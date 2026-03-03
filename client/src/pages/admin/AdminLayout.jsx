import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { getMe, logout } from '../../api';

const sidebar = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { to: '/admin/cards', label: 'Cards' },
  { to: '/admin/bulk-import', label: 'Bulk Import' },

    { to: '/admin/greatcards', label: '🔥 Great.Cards API' },  // 🔥 YE ADD

  { to: '/admin/banks', label: 'Banks' },
  { to: '/admin/categories', label: 'Categories' },
  { to: '/admin/news', label: 'News' },
  { to: '/admin/posts', label: 'Blog Posts' },
  { to: '/admin/reviews', label: 'Reviews' },
  { to: '/admin/affiliates', label: 'Affiliates' },
  { to: '/admin/clicks', label: 'Click Stats' },

{ to: '/admin/leads', label: '💎 Leads' }, 

{ to: '/admin/influencers', label: '🌟 Influencers' }, 
{ to: '/admin/influencers-pending', label: '⏳ Pending Apps' },

  { to: '/admin/ads', label: 'Ads' },
  { to: '/admin/subscribers', label: 'Subscribers' },
  { to: '/admin/contacts', label: 'Contacts' },
  { to: '/admin/redirects', label: 'Redirects' },
  { to: '/admin/faqs', label: 'FAQs' },
  { to: '/admin/testimonials', label: 'Testimonials' },
  { to: '/admin/settings', label: 'Settings' },
];

export default function AdminLayout() {
  const [admin, setAdmin] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    getMe()
      .then((r) => setAdmin(r.data))
      .catch(() => {
        localStorage.removeItem('adminToken');
        navigate('/admin', { replace: true });
      });
  }, [navigate]);

  const handleLogout = () => {
    logout().catch(() => {});
    localStorage.removeItem('adminToken');
    navigate('/admin');
  };

  if (!admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--credspy-bg)]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-amber-500/30 border-t-amber-500" />
      </div>
    );
  }

  return (
    <div className="admin-layout flex min-h-screen bg-[var(--credspy-bg)]">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-[var(--credspy-border)] bg-[var(--admin-sidebar)] transition-transform duration-300 ease-in-out lg:translate-x-0 flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-16 items-center justify-between px-4 border-b border-[var(--credspy-border)]">
          <span className="font-bold gradient-text">CredSpy</span>
          <button type="button" className="lg:hidden p-2 text-[var(--credspy-muted)] hover:text-white" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <nav className="space-y-1 overflow-y-auto p-4 pb-24">
          {sidebar.map(({ to, label }) => {
            const isActive = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                onClick={() => setSidebarOpen(false)}
                className={`block w-full rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-amber-500/25 text-amber-400 border-l-2 border-amber-400'
                    : 'text-[var(--credspy-muted)] hover:bg-[var(--admin-sidebar-hover)] hover:text-white hover:border-l-2 hover:border-transparent'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="flex-1" />
        <div className="border-t border-[var(--credspy-border)] p-4 mt-auto">
          <p className="truncate text-sm text-[var(--credspy-muted)]">{admin.email}</p>
          <button type="button" onClick={handleLogout} className="mt-3 w-full rounded-lg bg-amber-500/10 px-3 py-2 text-sm text-amber-400 hover:bg-amber-500/20 transition-colors">Logout</button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-[var(--credspy-border)] bg-[var(--credspy-bg)]/95 backdrop-blur-sm px-4 sm:px-6">
          <button type="button" className="lg:hidden p-2 text-[var(--credspy-muted)] hover:text-white" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <h1 className="text-lg font-semibold text-white">Admin</h1>
        </header>
        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>

      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} aria-hidden="true" />}
    </div>
  );
}
