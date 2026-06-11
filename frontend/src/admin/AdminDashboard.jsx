import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import WorkshopsPanel from './panels/WorkshopsPanel';
import MenuPanel from './panels/MenuPanel';
import VideosPanel from './panels/VideosPanel';
import GalleryPanel from './panels/GalleryPanel';
import SubscribersPanel from './panels/SubscribersPanel';

const tabs = [
  { id: 'workshops', label: 'Workshops', icon: '👩‍🍳' },
  { id: 'menu', label: 'Menu', icon: '🍬' },
  { id: 'videos', label: 'Videos', icon: '🎬' },
  { id: 'gallery', label: 'Gallery', icon: '🖼️' },
  { id: 'subscribers', label: 'Subscribers', icon: '📧' },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('workshops');
  const [data, setData] = useState({ workshops: [], menu: [], videos: [], gallery: [], subscribers: [] });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const admin = JSON.parse(localStorage.getItem('modakalay_admin') || '{}');

  useEffect(() => {
    if (!localStorage.getItem('modakalay_token')) {
      navigate('/admin');
      return;
    }
    loadData();
  }, [navigate]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [workshops, menu, videos, gallery, subscribers] = await Promise.all([
        api.getWorkshops(true),
        api.getMenu(true),
        api.getVideos(),
        api.getGallery(),
        api.getSubscribers(),
      ]);
      setData({ workshops, menu, videos, gallery, subscribers });
    } catch {
      localStorage.removeItem('modakalay_token');
      navigate('/admin');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('modakalay_token');
    localStorage.removeItem('modakalay_admin');
    navigate('/admin');
  };

  const panels = {
    workshops: <WorkshopsPanel items={data.workshops} onRefresh={loadData} />,
    menu: <MenuPanel items={data.menu} onRefresh={loadData} />,
    videos: <VideosPanel items={data.videos} onRefresh={loadData} />,
    gallery: <GalleryPanel items={data.gallery} onRefresh={loadData} />,
    subscribers: <SubscribersPanel items={data.subscribers} onRefresh={loadData} />,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-maroon-950 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🪷</span>
            <div>
              <h1 className="font-display text-xl font-bold">Modakalay Admin</h1>
              <p className="text-xs text-maroon-200/60">Welcome, {admin.name || 'Admin'}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" className="text-sm text-saffron-300 hover:text-saffron-100 transition-colors">
              View Site
            </a>
            <button
              onClick={logout}
              className="px-4 py-2 bg-white/10 rounded-lg text-sm hover:bg-white/20 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-maroon-800 text-white shadow-md'
                  : 'bg-white text-maroon-700 hover:bg-saffron-50'
              }`}
            >
              <span>{tab.icon}</span> {tab.label}
              <span className="ml-1 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                {data[tab.id]?.length || 0}
              </span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-saffron-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            {panels[activeTab]}
          </div>
        )}
      </div>
    </div>
  );
}
