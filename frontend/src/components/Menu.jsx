import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const categories = ['all', 'classic', 'fusion', 'seasonal', 'premium'];

export default function Menu({ items = [] }) {
  const sectionRef = useRef(null);
  const [filter, setFilter] = useState('all');

  const filtered =
    filter === 'all' ? items : items.filter((item) => item.category === filter);

  useGSAP(
    () => {
      gsap.from('.menu-header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 40,
        opacity: 0,
        duration: 0.8,
      });
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      gsap.fromTo(
        '.menu-card',
        { y: 50, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.08,
          duration: 0.6,
          ease: 'power3.out',
        }
      );
    },
    { scope: sectionRef, dependencies: [filter], revertOnUpdate: true }
  );

  return (
    <section id="menu" ref={sectionRef} className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="menu-header text-center mb-12">
          <p className="text-saffron-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Our Menu
          </p>
          <h2 className="section-title mb-4">
            Modaks for Every <span className="text-saffron-500">Mood</span>
          </h2>
          <p className="text-maroon-600/70 max-w-2xl mx-auto">
            From timeless classics to bold fusion creations — pick your favourite flavour.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-all duration-300 ${
                filter === cat
                  ? 'bg-maroon-800 text-white shadow-lg'
                  : 'bg-white text-maroon-700 hover:bg-saffron-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item._id}
              className="menu-card group relative bg-white rounded-2xl overflow-hidden shadow-md card-hover"
            >
              {item.popular && (
                <span className="absolute top-4 left-4 z-10 px-3 py-1 bg-saffron-500 text-white text-xs font-bold rounded-full">
                  Popular
                </span>
              )}
              <div className="overflow-hidden h-48">
                <img
                  src={item.image || 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400'}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display text-xl font-bold text-maroon-900">{item.name}</h3>
                  <span className="text-saffron-600 font-bold text-lg">₹{item.price}</span>
                </div>
                <p className="text-sm text-maroon-600/70 mb-3">{item.description}</p>
                <span className="inline-block px-3 py-1 bg-saffron-50 text-saffron-700 text-xs rounded-full capitalize">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-maroon-500 py-12">No items in this category yet.</p>
        )}
      </div>
    </section>
  );
}
