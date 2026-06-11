import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Menu from '../components/Menu';
import Videos from '../components/Videos';
import Workshops from '../components/Workshops';
import Gallery from '../components/Gallery';
import Footer from '../components/Footer';
import SubscribePopup from '../components/SubscribePopup';
import { api } from '../api/client';

export default function HomePage() {
  const [menu, setMenu] = useState([]);
  const [videos, setVideos] = useState([]);
  const [workshops, setWorkshops] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getMenu(), api.getVideos(), api.getWorkshops(), api.getGallery()])
      .then(([menuData, videoData, workshopData, galleryData]) => {
        setMenu(menuData);
        setVideos(videoData);
        setWorkshops(workshopData);
        setGallery(galleryData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-12 h-12 border-4 border-saffron-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          <Menu items={menu} />
          <Videos videos={videos} />
          <Workshops workshops={workshops} />
          <Gallery images={gallery} />
        </>
      )}
      <Footer />
      <SubscribePopup />
    </div>
  );
}
