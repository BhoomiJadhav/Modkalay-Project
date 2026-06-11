import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function Gallery({ images = [] }) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.from('.gallery-item', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        scale: 0.8,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'back.out(1.4)',
      });
    },
    { scope: sectionRef }
  );

  if (images.length === 0) return null;

  return (
    <section id="gallery" ref={sectionRef} className="py-24 bg-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-saffron-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Gallery
          </p>
          <h2 className="section-title">
            Moments of <span className="text-saffron-500">Sweetness</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <div
              key={img._id}
              className={`gallery-item relative overflow-hidden rounded-2xl group ${
                i === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img
                src={img.url}
                alt={img.title || 'Modakalay gallery'}
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  i === 0 ? 'h-80 md:h-full' : 'h-48'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-medium text-sm">{img.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
