import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.login(email, password);
      localStorage.setItem('modakalay_token', res.token);
      localStorage.setItem('modakalay_admin', JSON.stringify(res.admin));
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cream via-saffron-50 to-maroon-100 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-4xl">🪷</span>
          <h1 className="font-display text-3xl font-bold text-maroon-900 mt-2">Modakalay Admin</h1>
          <p className="text-maroon-600/70 text-sm mt-1">Sign in to manage your content</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl p-8 space-y-5"
        >
          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">{error}</div>
          )}

          <div>
            <label className="block text-sm font-medium text-maroon-800 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-saffron-200 focus:border-saffron-500 focus:ring-2 focus:ring-saffron-200 outline-none"
              placeholder="admin@modakalay.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-maroon-800 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-saffron-200 focus:border-saffron-500 focus:ring-2 focus:ring-saffron-200 outline-none"
            />
          </div>

          <button type="submit" disabled={loading} className="w-full btn-primary justify-center">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <a href="/" className="block text-center text-sm text-maroon-400 hover:text-maroon-600">
            ← Back to website
          </a>
        </form>
      </div>
    </div>
  );
}
