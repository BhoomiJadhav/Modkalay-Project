import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import heromodak from "../assets/heromodak.jpg";
export default function Hero() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-badge", { scale: 0, opacity: 0, duration: 0.5 })
        .from(
          ".hero-title span",
          { y: 80, opacity: 0, stagger: 0.15, duration: 0.8 },
          "-=0.2",
        )
        .from(".hero-sub", { y: 30, opacity: 0, duration: 0.6 }, "-=0.4")
        .from(
          ".hero-cta",
          { y: 20, opacity: 0, stagger: 0.1, duration: 0.5 },
          "-=0.3",
        )
        .from(
          ".hero-visual",
          { scale: 0.8, opacity: 0, duration: 1, ease: "back.out(1.4)" },
          "-=0.6",
        )
        .from(
          ".hero-float",
          { y: 40, opacity: 0, stagger: 0.2, duration: 0.8 },
          "-=0.5",
        );

      gsap.to(".hero-orb-1", {
        y: -20,
        x: 10,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-orb-2", {
        y: 15,
        x: -15,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      <div className="hero-orb-1 absolute top-20 left-10 w-64 h-64 bg-saffron-300/30 rounded-full blur-3xl" />
      <div className="hero-orb-2 absolute bottom-20 right-10 w-80 h-80 bg-maroon-300/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full bg-saffron-100 text-saffron-700 text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-saffron-500 rounded-full animate-pulse" />
            Artisan Modaks Since 2018
          </div>

          <h1 className="hero-title font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="block text-maroon-950">Sweet</span>
            <span className="block bg-gradient-to-r from-saffron-500 via-gold to-maroon-700 bg-clip-text text-transparent">
              Traditions
            </span>
            <span className="block text-maroon-950">Crafted Fresh</span>
          </h1>

          <p className="hero-sub text-lg text-maroon-700/80 max-w-lg mb-8 leading-relaxed">
            From handcrafted modaks to viral recipe videos and hands-on
            workshops — Modakalay brings the joy of Ganesh Chaturthi to your
            table, every day.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#menu" className="hero-cta btn-primary">
              Explore Menu
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a href="#workshops" className="hero-cta btn-outline">
              Join a Workshop
            </a>
          </div>

          <div className="hero-float flex gap-8 mt-12">
            {[
              { num: "50K+", label: "Happy Customers" },
              { num: "3M+", label: "Video Views" },
              { num: "200+", label: "Workshops Held" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl md:text-3xl font-bold text-maroon-800">
                  {stat.num}
                </p>
                <p className="text-xs text-maroon-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual relative">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute inset-0 bg-gradient-to-br from-saffron-400/20 to-maroon-600/20 rounded-3xl transform rotate-3" />
            <img
              src={heromodak}
              alt="Beautiful modaks by Modakalay"
              className="relative rounded-3xl shadow-2xl w-full object-cover aspect-square animate-float"
            />
            <div className="hero-float absolute -bottom-4 -left-4 glass rounded-2xl p-4 shadow-xl">
              <p className="text-sm font-semibold text-maroon-800">
                ⭐ 4.9 Rating
              </p>
              <p className="text-xs text-maroon-500">500+ reviews</p>
            </div>
            <div className="hero-float absolute -top-4 -right-4 bg-maroon-800 text-white rounded-2xl p-4 shadow-xl">
              <p className="text-2xl font-bold">🪷</p>
              <p className="text-xs">Fresh Daily</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
