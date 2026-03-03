import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats, getLeadsStats, getGreatCardsData } from '../../api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const statCards = [
  { key: 'cards', label: 'Cards', to: '/admin/cards', iconBg: 'bg-amber-500/15', iconColor: 'text-amber-400' },
  { key: 'banks', label: 'Banks', to: '/admin/banks', iconBg: 'bg-sky-500/15', iconColor: 'text-sky-400' },
  { key: 'categories', label: 'Categories', to: '/admin/categories', iconBg: 'bg-emerald-500/15', iconColor: 'text-emerald-400' },
  { key: 'news', label: 'News', to: '/admin/news', iconBg: 'bg-violet-500/15', iconColor: 'text-violet-400' },
  { key: 'posts', label: 'Blog Posts', to: '/admin/posts', iconBg: 'bg-rose-500/15', iconColor: 'text-rose-400' },
  { key: 'reviews', label: 'Reviews', to: '/admin/reviews', iconBg: 'bg-orange-500/15', iconColor: 'text-orange-400' },
  { key: 'affiliates', label: 'Affiliates', to: '/admin/affiliates', iconBg: 'bg-cyan-500/15', iconColor: 'text-cyan-400' },
  { key: 'subscribers', label: 'Subscribers', to: '/admin/subscribers', iconBg: 'bg-lime-500/15', iconColor: 'text-lime-400' },
  { key: 'contacts', label: 'Contacts', to: '/admin/contacts', iconBg: 'bg-pink-500/15', iconColor: 'text-pink-400' },
  { key: 'unreadContacts', label: 'Unread', to: '/admin/contacts', iconBg: 'bg-red-500/15', iconColor: 'text-red-400' },
  { key: 'clicksToday', label: 'Clicks Today', to: '/admin/clicks', iconBg: 'bg-amber-500/15', iconColor: 'text-amber-400' },
  // statCards array mein ye 2 ADD KARO (end mein):
  { key: 'leadsToday', label: '🆕 Leads Today', to: '/admin/leads', iconBg: 'bg-emerald-500/15', iconColor: 'text-emerald-400' },
  { key: 'totalLeads', label: '💎 Total Leads', to: '/admin/leads', iconBg: 'bg-indigo-500/15', iconColor: 'text-indigo-400' },


  // 🔥 GREAT.CARDS CARDS (YE 3 ADD KARO):
  { key: 'greatcards_count', label: '🔥 Great.Cards', to: '/admin/greatcards', iconBg: 'bg-gradient-to-r from-emerald-500 to-green-500/15', iconColor: 'text-emerald-400' },
  { key: 'greatcards_today', label: '📈 API Syncs', to: '/admin/greatcards', iconBg: 'bg-blue-500/15', iconColor: 'text-blue-400' },

  // DSA LINK
  { key: 'totalDSAs', label: '👔 DSAs', to: '/admin/dsas', iconBg: 'bg-fuchsia-500/15', iconColor: 'text-fuchsia-400' },
];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);


  //   getDashboardStats()
  //     .then((r) => setData(r.data))
  //     .catch(() => setData({ counts: {} }))
  //     .finally(() => setLoading(false));
  // }, []);


  // useEffect update:

  // useEffect(() => {
  //   const loadData = async () => {
  //     try {
  //       const [statsRes, leadsRes] = await Promise.all([
  //         getDashboardStats(),
  //         getLeadsStats({ days: 30 })
  //       ]);
  //       setData({
  //         ...statsRes.data,
  //         leadStats: leadsRes.data.stats || []
  //       });
  //     } catch (err) {
  //       setData({ counts: {} });
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   loadData();
  // }, []);



  useEffect(() => {
    const loadData = async () => {
      try {
        const [statsRes, leadsRes, greatcardsRes] = await Promise.all([
          getDashboardStats(),
          getLeadsStats({ days: 30 }),
          getGreatCardsData()
        ]);

        setData({
          ...statsRes.data,
          leadStats: leadsRes.data.stats || [],
          greatcards: greatcardsRes.data || { cards: [] }
        });
      } catch (err) {
        setData({ counts: {} });
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);


  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="relative">
          <div className="h-14 w-14 rounded-full border-2 border-amber-500/20" />
          <div className="absolute inset-0 h-14 w-14 rounded-full border-2 border-transparent border-t-amber-500 animate-spin" />
        </div>
        <p className="mt-4 text-sm text-[var(--credspy-muted)]">Loading dashboard…</p>
      </div>
    );
  }

  const counts = data?.counts || {};

  const greatcardsData = data?.greatcards || { cards: [] };

  //   return (
  //     <div className="space-y-8">
  //       <div>
  //         <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Dashboard</h1>
  //         <p className="mt-1 text-[var(--credspy-muted)]">Overview of your CredSpy admin</p>
  //       </div>

  //       <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  //         {statCards.map(({ key, label, to, iconBg, iconColor }) => (
  //           <Link
  //             key={key}
  //             to={to}
  //             className="card-glass card-premium-hover rounded-2xl border border-[var(--credspy-border)] p-6 transition-all duration-200"
  //           >
  //             <div className={`inline-flex rounded-xl ${iconBg} p-2.5`}>
  //               <svg className={`h-5 w-5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  //               </svg>
  //             </div>
  //             <p className="mt-4 text-sm font-medium text-[var(--credspy-muted)]">{label}</p>
  //             <p className="mt-1 text-3xl font-bold text-white">{counts[key] ?? 0}</p>
  //           </Link>
  //         ))}
  //       </div>

  //       <div className="grid gap-8 lg:grid-cols-2">
  //         <div className="card-glass rounded-2xl border border-[var(--credspy-border)] p-6">
  //           <h2 className="text-lg font-semibold text-white">Recent Cards</h2>
  //           <ul className="mt-4 space-y-3">
  //             {(data?.recentCards || []).map((c) => (
  //               <li key={c._id} className="flex items-center justify-between rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50 px-4 py-3">
  //                 <Link to="/admin/cards" className="text-[var(--credspy-text)] hover:text-amber-400 transition">{c.title}</Link>
  //                 <span className="text-xs text-[var(--credspy-muted)]">{new Date(c.createdAt).toLocaleDateString()}</span>
  //               </li>
  //             ))}
  //             {(!data?.recentCards || data.recentCards.length === 0) && (
  //               <li className="rounded-xl border border-dashed border-[var(--credspy-border)] px-4 py-6 text-center text-[var(--credspy-muted)]">No cards yet</li>
  //             )}
  //           </ul>
  //         </div>
  //         <div className="card-glass rounded-2xl border border-[var(--credspy-border)] p-6">
  //           <h2 className="text-lg font-semibold text-white">Recent Contacts</h2>
  //           <ul className="mt-4 space-y-3">
  //             {(data?.recentContacts || []).map((c) => (
  //               <li key={c._id} className="flex items-center justify-between rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50 px-4 py-3">
  //                 <span className="text-[var(--credspy-text)]">{c.name}</span>
  //                 <span className="text-xs text-[var(--credspy-muted)]">{new Date(c.createdAt).toLocaleDateString()}</span>
  //               </li>
  //             ))}
  //             {(!data?.recentContacts || data.recentContacts.length === 0) && (
  //               <li className="rounded-xl border border-dashed border-[var(--credspy-border)] px-4 py-6 text-center text-[var(--credspy-muted)]">No messages yet</li>
  //             )}
  //           </ul>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }



  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Dashboard</h1>
        <p className="mt-1 text-[var(--credspy-muted)]">Overview of your CredSpy admin</p>
      </div>

      {/* EXISTING STAT CARDS - NO CHANGE */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {statCards.map(({ key, label, to, iconBg, iconColor }) => (
          <Link
            key={key}
            to={to}
            className="card-glass card-premium-hover rounded-2xl border border-[var(--credspy-border)] p-6 transition-all duration-200"
          >
            <div className={`inline-flex rounded-xl ${iconBg} p-2.5`}>
              <svg className={`h-5 w-5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <p className="mt-4 text-sm font-medium text-[var(--credspy-muted)]">{label}</p>
            <p className="mt-1 text-3xl font-bold text-white">{counts[key] ?? 0}</p>
          </Link>
        ))}
      </div>

      {/* 🔥 GREAT.CARDS SECTION - YE NAYA SECTION ADD KARO (stat cards ke BAAD) */}
      <div className="card-glass rounded-2xl border border-[var(--credspy-border)] p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-4 border-b border-[var(--credspy-border)]">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">🔥 Great.Cards Status</h2>
            <p className="text-sm text-[var(--credspy-muted)]">Auto-synced cards from Great.Cards API</p>
          </div>
          <Link
            to="/admin/greatcards"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-2.5 text-sm font-semibold text-white hover:from-emerald-600 hover:to-green-700 transition-all shadow-lg shadow-emerald-500/20"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Manage Great.Cards
          </Link>
        </div>

        {/* STATS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="text-center p-6 rounded-xl bg-[var(--credspy-surface)]/50 border border-[var(--credspy-border)]">
            <div className="text-2xl font-bold text-emerald-400">{greatcardsData.cards?.length || 0}</div>
            <div className="text-sm text-[var(--credspy-muted)] mt-1">Total API Cards</div>
          </div>
          <div className="text-center p-6 rounded-xl bg-[var(--credspy-surface)]/50 border border-[var(--credspy-border)]">
            <div className="text-2xl font-bold text-blue-400">
              {greatcardsData.cards?.filter(c => new Date(c.last_updated) > new Date(Date.now() - 24 * 60 * 60 * 1000)).length || 0}
            </div>
            <div className="text-sm text-[var(--credspy-muted)] mt-1">Updated Today</div>
          </div>
          <div className="text-center p-6 rounded-xl bg-[var(--credspy-surface)]/50 border border-[var(--credspy-border)]">
            <div className="text-2xl font-bold text-amber-400">{greatcardsData.stats?.banks || 0}</div>
            <div className="text-sm text-[var(--credspy-muted)] mt-1">Banks Synced</div>
          </div>
          <div className="text-center p-6 rounded-xl bg-[var(--credspy-surface)]/50 border border-[var(--credspy-border)]">
            <div className="text-sm text-[var(--credspy-muted)]">
              {greatcardsData.cards?.[0]?.last_updated
                ? new Date(greatcardsData.cards[0].last_updated).toLocaleString()
                : 'Never synced'
              }
            </div>
            <div className="text-xs text-[var(--credspy-muted)]/70 mt-1">Last Sync</div>
          </div>
        </div>

        {/* RECENT API CARDS TABLE */}
        <div className="overflow-x-auto rounded-xl border border-[var(--credspy-border)]">
          <table className="w-full text-sm">
            <thead className="bg-[var(--credspy-surface)]/50">
              <tr className="border-b border-[var(--credspy-border)]">
                <th className="p-3 text-left text-[var(--credspy-muted)] font-medium">Recent API Cards</th>
                <th className="p-3 text-left text-[var(--credspy-muted)] font-medium">Bank</th>
                <th className="p-3 text-left text-[var(--credspy-muted)] font-medium">Updated</th>
              </tr>
            </thead>
            <tbody>
              {greatcardsData.cards?.slice(0, 5).map((card) => (
                <tr key={card._id} className="border-b border-[var(--credspy-border)]/50 hover:bg-[var(--credspy-surface)]/30">
                  <td className="p-3 font-medium text-[var(--credspy-text)] max-w-xs truncate">
                    {card.title}
                    <span className="ml-2 px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">API</span>
                  </td>
                  <td className="p-3 text-[var(--credspy-muted)]">{card.bank}</td>
                  <td className="p-3 text-xs text-[var(--credspy-muted)]">
                    {new Date(card.last_updated).toLocaleDateString()}
                  </td>
                </tr>
              )) || (
                  <tr>
                    <td colSpan={3} className="p-12 text-center text-[var(--credspy-muted)]">
                      No Great.Cards data yet. Click "Manage Great.Cards" to sync 50+ cards!
                    </td>
                  </tr>
                )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 🔥 LEAD STATS CHART */}
      {data?.leadStats && data.leadStats.length > 0 && (
        <div className="card-glass rounded-2xl border border-[var(--credspy-border)] p-8">
          <h2 className="text-xl font-bold text-white mb-6">📈 30-Day Lead Activity</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.leadStats} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickFormatter={(val) => new Date(val).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} />
                <YAxis stroke="#94a3b8" fontSize={12} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#34d399' }}
                  labelFormatter={(label) => new Date(label).toLocaleDateString()}
                />
                <Line type="monotone" dataKey="count" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 0 }} activeDot={{ r: 6, fill: '#34d399', stroke: '#fff', strokeWidth: 2 }} animationDuration={1500} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* YE EXISTING SECTION KO YAHAN COPY-PASTE KARO (Great.Cards section ke niche) */}
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="card-glass rounded-2xl border border-[var(--credspy-border)] p-6">
          <h2 className="text-lg font-semibold text-white">Recent Cards</h2>
          <ul className="mt-4 space-y-3">
            {(data?.recentCards || []).map((c) => (
              <li key={c._id} className="flex items-center justify-between rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50 px-4 py-3">
                <Link to="/admin/cards" className="text-[var(--credspy-text)] hover:text-amber-400 transition">{c.title}</Link>
                <span className="text-xs text-[var(--credspy-muted)]">{new Date(c.createdAt).toLocaleDateString()}</span>
              </li>
            ))}
            {(!data?.recentCards || data.recentCards.length === 0) && (
              <li className="rounded-xl border border-dashed border-[var(--credspy-border)] px-4 py-6 text-center text-[var(--credspy-muted)]">No cards yet</li>
            )}
          </ul>
        </div>
        <div className="card-glass rounded-2xl border border-[var(--credspy-border)] p-6">
          <h2 className="text-lg font-semibold text-white">Recent Contacts</h2>
          <ul className="mt-4 space-y-3">
            {(data?.recentContacts || []).map((c) => (
              <li key={c._id} className="flex items-center justify-between rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50 px-4 py-3">
                <span className="text-[var(--credspy-text)]">{c.name}</span>
                <span className="text-xs text-[var(--credspy-muted)]">{new Date(c.createdAt).toLocaleDateString()}</span>
              </li>
            ))}
            {(!data?.recentContacts || data.recentContacts.length === 0) && (
              <li className="rounded-xl border border-dashed border-[var(--credspy-border)] px-4 py-6 text-center text-[var(--credspy-muted)]">No messages yet</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}