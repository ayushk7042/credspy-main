import { useState, useEffect } from 'react';
import { getSubscribers, toggleSubscriber } from '../../api';

export default function AdminSubscribers() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => { setLoading(true); getSubscribers().then((r) => setList(r.data || [])).catch(() => setList([])).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const handleToggle = async (id) => {
    try { await toggleSubscriber(id); load(); } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Newsletter Subscribers</h1>
      <p className="mt-1 text-sm text-[var(--credspy-muted)]">Manage email list. Toggle to activate/deactivate.</p>
      {loading ? (
        <div className="mt-6 flex justify-center"><div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-500/30 border-t-amber-500" /></div>
      ) : (
        <div className="mt-6 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-[var(--credspy-border)]"><th className="p-4 text-white">Email</th><th className="p-4 text-white">Name</th><th className="p-4 text-white">Status</th><th className="p-4 text-white">Subscribed</th><th className="p-4 text-white">Actions</th></tr></thead>
            <tbody>
              {list.map((s) => (
                <tr key={s._id} className="border-b border-[var(--credspy-border)]">
                  <td className="p-4 text-[var(--credspy-text)]">{s.email}</td>
                  <td className="p-4 text-[var(--credspy-muted)]">{s.name || '—'}</td>
                  <td className="p-4">{s.isActive ? <span className="text-emerald-400">Active</span> : <span className="text-[var(--credspy-muted)]">Inactive</span>}</td>
                  <td className="p-4 text-[var(--credspy-muted)]">{new Date(s.createdAt).toLocaleDateString()}</td>
                  <td className="p-4"><button type="button" onClick={() => handleToggle(s._id)} className="text-amber-400 hover:underline">{s.isActive ? 'Deactivate' : 'Activate'}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && <p className="p-6 text-center text-[var(--credspy-muted)]">No subscribers yet.</p>}
        </div>
      )}
    </div>
  );
}
