import { useState } from 'react';
import { api } from '../../api/client';

const empty = {
  title: '',
  description: '',
  url: '',
  platform: 'youtube',
  thumbnail: '',
  views: '0',
  featured: false,
  order: 0,
};

export default function VideosPanel({ items, onRefresh }) {
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form, order: Number(form.order) };
      if (editing) {
        await api.updateVideo(editing, payload);
      } else {
        await api.createVideo(payload);
      }
      setForm(empty);
      setEditing(null);
      setShowForm(false);
      onRefresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setForm({ ...item, order: item.order });
    setEditing(item._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this video?')) return;
    await api.deleteVideo(id);
    onRefresh();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display text-xl font-bold text-maroon-900">Videos</h2>
        <button
          onClick={() => { setShowForm(!showForm); setEditing(null); setForm(empty); }}
          className="btn-primary text-sm"
        >
          {showForm ? 'Cancel' : '+ Add Video'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4 mb-8 p-4 bg-saffron-50 rounded-xl">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Title</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500" required />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Platform</label>
            <select value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500">
              {['youtube', 'instagram', 'facebook', 'other'].map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Embed URL (e.g. https://www.youtube.com/embed/VIDEO_ID)</label>
            <input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500" required />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Thumbnail URL</label>
            <input value={form.thumbnail} onChange={(e) => setForm({ ...form, thumbnail: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Views</label>
            <input value={form.views} onChange={(e) => setForm({ ...form, views: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500" placeholder="1.2M" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500" />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured
          </label>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Order</label>
            <input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500" />
          </div>
          <button type="submit" disabled={loading} className="sm:col-span-2 btn-primary text-sm justify-center">
            {loading ? 'Saving...' : editing ? 'Update Video' : 'Add Video'}
          </button>
        </form>
      )}

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item._id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
            {item.thumbnail && <img src={item.thumbnail} alt="" className="w-20 h-12 rounded object-cover" />}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm truncate">{item.title}</h3>
              <p className="text-xs text-gray-500">{item.platform} · {item.views} views{item.featured ? ' · ⭐' : ''}</p>
            </div>
            <button onClick={() => handleEdit(item)} className="px-3 py-1 text-xs bg-saffron-100 text-saffron-700 rounded-lg">Edit</button>
            <button onClick={() => handleDelete(item._id)} className="px-3 py-1 text-xs bg-red-50 text-red-600 rounded-lg">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
