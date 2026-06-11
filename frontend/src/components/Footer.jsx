export default function Footer() {
  return (
    <footer className="bg-maroon-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🪷</span>
              <span className="font-display text-2xl font-bold">Modakalay</span>
            </div>
            <p className="text-maroon-200/60 text-sm leading-relaxed">
              Artisan modaks, viral recipes & hands-on workshops. Bringing the
              sweetness of tradition to your celebrations.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-saffron-400">Quick Links</h4>
            <ul className="space-y-2 text-sm text-maroon-200/70">
              {["Menu", "Videos", "Workshops", "Gallery"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="hover:text-saffron-400 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-saffron-400">Connect</h4>
            <div className="flex gap-4 mb-4">
              {["YouTube", "Instagram", "Facebook"].map((social) => (
                <span
                  key={social}
                  className="px-3 py-1 bg-white/10 rounded-full text-xs hover:bg-saffron-500/30 transition-colors cursor-pointer"
                >
                  {social}
                </span>
              ))}
            </div>
            <p className="text-sm text-maroon-200/60">📧 hello@modakalay.com</p>
            <p className="text-sm text-maroon-200/60">📍 Pune, Maharashtra</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-maroon-200/40">
          © {new Date().getFullYear()} Modakalay. crafted by Wrembler.
        </div>
      </div>
    </footer>
  );
}
