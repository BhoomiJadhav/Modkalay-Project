import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { api } from "../api/client";

gsap.registerPlugin(ScrollTrigger);

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function Workshops() {
  const sectionRef = useRef(null);
  const [workshops, setWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWorkshops() {
      try {
        const data = await api.getWorkshops();
        console.log("Workshops:", data); // optional for debugging
        setWorkshops(data);
      } catch (err) {
        console.error("Error fetching workshops:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchWorkshops();
  }, []);
  useGSAP(
    () => {
      gsap.from(".workshop-header", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        y: 40,
        opacity: 0,
        duration: 0.8,
      });

      gsap.from(".workshop-card", {
        scrollTrigger: { trigger: ".workshop-grid", start: "top 85%" },
        x: -40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: "power3.out",
      });
    },
    { scope: sectionRef },
  );

  const upcoming = workshops.filter((w) => new Date(w.date) >= new Date());
  if (loading) {
    return (
      <section className="py-24 text-center">
        <p className="text-maroon-600">Loading workshops...</p>
      </section>
    );
  }
  return (
    <section id="workshops" ref={sectionRef} className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="workshop-header text-center mb-12">
          <p className="text-saffron-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Learn With Us
          </p>
          <h2 className="section-title mb-4">
            Upcoming <span className="text-saffron-500">Workshops</span>
          </h2>
          <p className="text-maroon-600/70 max-w-2xl mx-auto">
            Master the art of modak making in our hands-on sessions. Limited
            seats — book early!
          </p>
        </div>

        <div className="workshop-grid space-y-6">
          {upcoming.map((workshop) => (
            <div
              key={workshop._id}
              className="workshop-card group flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden shadow-lg card-hover"
            >
              <div className="md:w-72 shrink-0 relative overflow-hidden h-48 md:h-auto">
                <img
                  src={
                    workshop.image ||
                    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400"
                  }
                  alt={workshop.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {workshop.featured && (
                  <span className="absolute top-4 left-4 px-3 py-1 bg-maroon-800 text-white text-xs font-bold rounded-full">
                    Featured
                  </span>
                )}
              </div>

              <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-maroon-900 mb-2">
                    {workshop.title}
                  </h3>
                  <p className="text-maroon-600/70 text-sm mb-4 line-clamp-2">
                    {workshop.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-maroon-700">
                      <span>📅</span> {formatDate(workshop.date)}
                    </div>
                    <div className="flex items-center gap-2 text-maroon-700">
                      <span>🕐</span> {workshop.time}
                    </div>
                    <div className="flex items-center gap-2 text-maroon-700">
                      <span>📍</span> {workshop.location}
                    </div>
                    <div className="flex items-center gap-2 text-maroon-700">
                      <span>👥</span> {workshop.seatsLeft} seats left
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-saffron-100">
                  <span className="text-2xl font-bold text-saffron-600">
                    ₹{workshop.price}
                  </span>
                  <button
                    onClick={() =>
                      document.getElementById("subscribe-trigger")?.click()
                    }
                    className="btn-primary text-sm"
                  >
                    Get Notified
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {upcoming.length === 0 && (
          <p className="text-center text-maroon-500 py-12">
            No upcoming workshops right now. Subscribe to get notified!
          </p>
        )}
      </div>
    </section>
  );
}
