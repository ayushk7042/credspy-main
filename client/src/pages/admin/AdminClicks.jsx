import { useState, useEffect } from 'react';
import { getClickStats, getAffiliateClicks } from '../../api';

export default function AdminClicks() {
  const [stats, setStats] = useState([]);
  const [clicks, setClicks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState(30);

  // useEffect(() => {
  //   setLoading(true);
  //   Promise.all([
  //     getClickStats({ days }).then((r) =>
       
  //        setStats(r.data || [])),
  //     getAffiliateClicks().then((r) => setClicks(r.data || [])),
  //   ]).finally(() => setLoading(false));
  // }, [days]);


useEffect(() => {
  setLoading(true);
  Promise.all([
    getClickStats({ days }).then((r) => {
      console.log('🔍 CLICK STATS:', r.data);  // 👈 YE ADD
      setStats(r.data || []);
    }),
    getAffiliateClicks().then((r) => {
      console.log('🔍 ALL CLICKS:', r.data);  // 👈 YE ADD
      setClicks(r.data || []);
    }),
  ]).finally(() => setLoading(false));
}, [days]);



  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Affiliate Click Stats</h1>
      <p className="mt-1 text-sm text-[var(--credspy-muted)]">Track apply-link clicks by affiliate (for affiliate company reporting).</p>
      <div className="mt-4 flex gap-4 items-center">
        <label className="text-[var(--credspy-muted)]">Last</label>
        <select value={days} onChange={(e) => setDays(Number(e.target.value))} className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] px-4 py-2 text-white">
          <option value={7}>7 days</option>
          <option value={30}>30 days</option>
          <option value={90}>90 days</option>
        </select>
      </div>
      {loading ? (
        <div className="mt-6 flex justify-center"><div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-500/30 border-t-amber-500" /></div>
      ) : (
        <>
          <div className="mt-6 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-6">
            <h2 className="font-semibold text-white">Clicks by affiliate</h2>
            <div className="mt-4 space-y-2">
              {stats.length === 0 ? <p className="text-[var(--credspy-muted)]">No clicks in this period.</p> : stats.map((s) => (
                <div key={s._id} className="flex justify-between items-center rounded-lg bg-[var(--credspy-surface)] px-4 py-2">
                  <span className="text-[var(--credspy-text)]">{s.name} {s.company && `(${s.company})`}</span>
                  <span className="font-semibold text-amber-400">{s.count}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] overflow-x-auto">
            <h2 className="p-4 font-semibold text-white">Recent clicks (last 500)</h2>
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b border-[var(--credspy-border)]"><th className="p-4 text-white">Affiliate</th><th className="p-4 text-white">Card</th><th className="p-4 text-white">Date</th></tr></thead>
              <tbody>
                {clicks.slice(0, 100).map((c) => (
                  <tr key={c._id} className="border-b border-[var(--credspy-border)]">
                    <td className="p-4 text-[var(--credspy-text)]">{c.affiliate?.name}</td>
                    <td className="p-4 text-[var(--credspy-muted)]">{c.card?.title || '—'}</td>
                    <td className="p-4 text-[var(--credspy-muted)]">{new Date(c.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {clicks.length > 100 && <p className="p-4 text-sm text-[var(--credspy-muted)]">Showing 100 of {clicks.length}</p>}
          </div>
        </>
      )}
    </div>
  );
}
