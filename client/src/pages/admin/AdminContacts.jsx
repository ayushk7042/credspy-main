import { useState, useEffect } from 'react';
import { getContacts, markContactRead, deleteContact } from '../../api';

export default function AdminContacts() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const load = () => { setLoading(true); getContacts().then((r) => setList(r.data || [])).catch(() => setList([])).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const handleMarkRead = async (id) => {
    try { await markContactRead(id); load(); setSelected((s) => (s && s._id === id ? { ...s, isRead: true } : s)); } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this message?')) return;
    try { await deleteContact(id); load(); if (selected?._id === id) setSelected(null); } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Contact Messages</h1>
      <p className="mt-1 text-sm text-[var(--credspy-muted)]">Messages from the contact form.</p>
      <div className="mt-6 flex gap-6 flex-col lg:flex-row">
        <div className="flex-1 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] overflow-x-auto">
          {loading ? (
            <div className="flex justify-center p-8"><div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-500/30 border-t-amber-500" /></div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b border-[var(--credspy-border)]"><th className="p-4 text-white">Name</th><th className="p-4 text-white">Email</th><th className="p-4 text-white">Subject</th><th className="p-4 text-white">Read</th><th className="p-4 text-white">Date</th></tr></thead>
              <tbody>
                {list.map((c) => (
                  <tr
                    key={c._id}
                    className={`border-b border-[var(--credspy-border)] cursor-pointer ${selected?._id === c._id ? 'bg-amber-500/10' : ''}`}
                    onClick={() => setSelected(c)}
                  >
                    <td className="p-4 text-[var(--credspy-text)]">{c.name}</td>
                    <td className="p-4 text-[var(--credspy-muted)]">{c.email}</td>
                    <td className="p-4 text-[var(--credspy-muted)] truncate max-w-[120px]">{c.subject}</td>
                    <td className="p-4">{c.isRead ? '✓' : <span className="text-amber-400">New</span>}</td>
                    <td className="p-4 text-[var(--credspy-muted)]">{new Date(c.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {!loading && list.length === 0 && <p className="p-6 text-center text-[var(--credspy-muted)]">No messages yet.</p>}
        </div>
        {selected && (
          <div className="w-full lg:w-96 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-6">
            <h3 className="font-semibold text-white">{selected.name}</h3>
            <p className="text-sm text-[var(--credspy-muted)]">{selected.email}</p>
            <p className="mt-2 text-sm text-amber-400/90">{selected.subject}</p>
            <p className="mt-4 text-[var(--credspy-text)] whitespace-pre-wrap">{selected.message}</p>
            <div className="mt-4 flex gap-2">
              {!selected.isRead && <button type="button" onClick={() => handleMarkRead(selected._id)} className="rounded-xl bg-amber-500/20 px-3 py-2 text-sm text-amber-400">Mark read</button>}
              <button type="button" onClick={() => handleDelete(selected._id)} className="rounded-xl border border-[var(--credspy-border)] px-3 py-2 text-sm text-red-400">Delete</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
