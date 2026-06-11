import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { api } from '../api/client';

const STORAGE_KEY = 'modakalay_popup_seen';

export default function SubscribePopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const popupRef = useRef(null);

  useEffect(() => {
    const seen = localStorage.getItem(STORAGE_KEY);
    if (!seen) {
      const timer = setTimeout(() => setVisible(true), 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  useGSAP(
    () => {
      if (visible) {
        gsap.from('.popup-overlay', { opacity: 0, duration: 0.3 });
        gsap.from('.popup-box', {
          scale: 0.8,
          opacity: 0,
          y: 30,
          duration: 0.5,
          ease: 'back.out(1.4)',
        });
      }
    },
    { scope: popupRef, dependencies: [visible] }
  );

  const close = () => {
    localStorage.setItem(STORAGE_KEY, 'true');
    setVisible(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setStatus(null);
    try {
      const res = await api.subscribe(email, name);
      setStatus({ type: 'success', message: res.message });
      setTimeout(close, 2000);
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        id="subscribe-trigger"
        className="hidden"
        onClick={() => setVisible(true)}
        aria-hidden
      />

      {visible && (
        <div ref={popupRef} className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="popup-overlay absolute inset-0 bg-maroon-950/70 backdrop-blur-sm" onClick={close} />

          <div className="popup-box relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-saffron-500 to-maroon-700 p-6 text-white text-center relative">
              <button
                onClick={close}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
                aria-label="Close"
              >
                ✕
              </button>
              <span className="text-4xl mb-2 block">🪷</span>
              <h3 className="font-display text-2xl font-bold">Stay Sweetly Updated!</h3>
              <p className="text-white/80 text-sm mt-1">
                Get notified about upcoming workshops & new modak flavours
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-maroon-800 mb-1">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Optional"
                  className="w-full px-4 py-3 rounded-xl border border-saffron-200 focus:border-saffron-500 focus:ring-2 focus:ring-saffron-200 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-maroon-800 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-saffron-200 focus:border-saffron-500 focus:ring-2 focus:ring-saffron-200 outline-none transition-all"
                />
              </div>

              {status && (
                <p
                  className={`text-sm text-center ${
                    status.type === 'success' ? 'text-green-600' : 'text-red-500'
                  }`}
                >
                  {status.message}
                </p>
              )}

              <button type="submit" disabled={loading} className="w-full btn-primary justify-center">
                {loading ? 'Subscribing...' : 'Notify Me 🔔'}
              </button>

              <button
                type="button"
                onClick={close}
                className="w-full text-sm text-maroon-400 hover:text-maroon-600 transition-colors"
              >
                Maybe later
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
