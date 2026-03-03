import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../../api';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('adminToken')) navigate('/admin/dashboard', { replace: true });
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await login(email, password);
      if (data.token) localStorage.setItem('adminToken', data.token);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--credspy-bg)] px-4">
      <div className="absolute inset-0 bg-mesh opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--credspy-bg)]" />
      <div className="relative w-full max-w-md">
        <div className="card-glass rounded-3xl border border-[var(--credspy-border)] p-8 sm:p-10 shadow-2xl shadow-black/30">
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold gradient-text tracking-tight">CredSpy Admin</h1>
            <p className="mt-2 text-sm text-[var(--credspy-muted)]">Sign in to manage your dashboard</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[var(--credspy-muted)] mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white placeholder-[var(--credspy-muted)]/60 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 focus:outline-none transition"
                placeholder="admin@credspy.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--credspy-muted)] mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white placeholder-[var(--credspy-muted)]/60 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 focus:outline-none transition"
                placeholder="••••••••"
                required
              />
            </div>
            {error && (
              <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3">
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 rounded-xl font-semibold transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Signing in…
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
          <p className="mt-8 text-center">
            <a href="/" className="inline-flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300 transition">
              ← Back to site
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
