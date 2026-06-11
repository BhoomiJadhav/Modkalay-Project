import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { api } from "../api/client";
gsap.registerPlugin(ScrollTrigger);

const platformIcons = {
  youtube: "▶️",
  instagram: "📸",
  facebook: "👍",
  other: "🎬",
};

export default function Videos() {
  const sectionRef = useRef(null);
  const [videos, setVideos] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);

  // useEffect(() => {
  //   fetch("/api/videos")
  //     .then((res) => res.json())
  //     .then((data) => setVideos(data))
  //     .catch((err) => console.error(err));
  // }, []);

  useEffect(() => {
    api
      .getVideos()
      .then((data) => {
        console.log(data);
        setVideos(data);
      })
      .catch((err) => console.error(err));
  }, []);

  useGSAP(
    () => {
      gsap.from(".video-header", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        y: 40,
        opacity: 0,
        duration: 0.8,
      });

      gsap.from(".video-card", {
        scrollTrigger: { trigger: ".video-grid", start: "top 85%" },
        y: 60,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: "power3.out",
      });
    },
    { scope: sectionRef },
  );

  const featured = videos.filter((v) => v.featured);
  const displayVideos = featured.length > 0 ? featured : videos;

  return (
    <section
      id="videos"
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-maroon-950 to-maroon-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="video-header text-center mb-12">
          <p className="text-saffron-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Social Media
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Our <span className="text-saffron-400">Viral</span> Videos
          </h2>
          <p className="text-maroon-200/70 max-w-2xl mx-auto">
            Join millions who watch our modak-making content across YouTube &
            Instagram.
          </p>
        </div>

        <div className="video-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayVideos.map((video) => (
            <button
              key={video._id}
              onClick={() => setActiveVideo(video)}
              className="video-card group text-left bg-white/5 backdrop-blur rounded-2xl overflow-hidden border border-white/10 hover:border-saffron-400/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={
                    video.thumbnail ||
                    "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400"
                  }
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="w-12 h-12 bg-saffron-500 rounded-full flex items-center justify-center text-white text-xl">
                    ▶
                  </span>
                </div>
                <span className="absolute top-3 right-3 px-2 py-1 bg-black/60 rounded-full text-xs">
                  {platformIcons[video.platform] || "🎬"} {video.views} views
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-sm leading-snug line-clamp-2">
                  {video.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {videos.length === 0 && (
          <p className="text-center text-maroon-300 py-12">
            Videos coming soon!
          </p>
        )}
      </div>

      {activeVideo && (
        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </section>
  );
}

function VideoModal({ video, onClose }) {
  const modalRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".modal-content", {
        scale: 0.9,
        opacity: 0,
        duration: 0.4,
        ease: "back.out(1.4)",
      });
    },
    { scope: modalRef },
  );

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="modal-content w-full max-w-3xl bg-maroon-950 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video">
          <iframe
            src={video.url}
            title={video.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="p-6">
          <h3 className="font-display text-xl font-bold mb-2">{video.title}</h3>
          <p className="text-maroon-200/70 text-sm">{video.description}</p>
          <button onClick={onClose} className="mt-4 btn-primary text-sm">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
