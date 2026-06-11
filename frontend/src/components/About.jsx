import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".about-content > *", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.fromTo(
        ".about-card",
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.7,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: ".about-cards",
            start: "top 80%",
            once: true,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  const features = [
    {
      icon: "🍬",
      title: "Handcrafted",
      desc: "Every modak made with love using traditional recipes",
    },
    {
      icon: "🎬",
      title: "Viral Content",
      desc: "Millions watch our modak-making videos on social media",
    },
    {
      icon: "👩‍🍳",
      title: "Workshops",
      desc: "Learn the art of modak making in our expert-led sessions",
    },
    {
      icon: "🌿",
      title: "Fresh Ingredients",
      desc: "Premium coconut, jaggery & seasonal flavours",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 bg-gradient-to-b from-cream via-white to-cream"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="about-content">
            <p className="text-saffron-600 font-semibold text-sm uppercase tracking-wider mb-3">
              Our Story
            </p>
            <h2 className="section-title mb-6">
              Where Tradition Meets{" "}
              <span className="text-saffron-500">Creativity</span>
            </h2>
            <p className="text-maroon-700/80 leading-relaxed mb-4">
              Modakalay started as a home kitchen passion project and grew into
              Pune&apos;s most loved modak brand. What began with classic
              ukadiche modaks has evolved into fusion flavours, viral social
              media content, and sold-out workshops.
            </p>
            <p className="text-maroon-700/80 leading-relaxed">
              We believe every modak tells a story — of festivals, family
              gatherings, and the sweet joy of creating something beautiful with
              your hands.
            </p>
          </div>

          <div className="about-cards grid sm:grid-cols-2 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="
                about-card
                relative
                p-7
                rounded-3xl
                bg-white
                border border-saffron-200
                shadow-lg shadow-saffron-100/40
                hover:shadow-2xl hover:shadow-saffron-200/40
                transition-all duration-500
                hover:-translate-y-2
                h-full
              "
              >
                <div className="w-14 h-14 rounded-2xl bg-saffron-100 flex items-center justify-center mb-5 text-3xl">
                  {f.icon}
                </div>
                <h3 className="font-display text-2xl font-bold text-maroon-900 mb-3">
                  {f.title}
                </h3>
                <p className="text-maroon-700 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
