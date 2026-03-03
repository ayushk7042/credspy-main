import { useState, useEffect } from 'react';
import { getRedirects, createRedirect, updateRedirect, deleteRedirect } from '../../api';

export default function AdminRedirects() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ fromPath: '', toPath: '', statusCode: 301 });
  const [editing, setEditing] = useState(null);

  const load = () => {
    setLoading(true);
    getRedirects()
      .then((r) => setList(r.data || []))
      .catch(() => setList([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const from = form.fromPath.startsWith('/') ? form.fromPath : `/${form.fromPath}`;
    try {
      if (editing) {
        await updateRedirect(editing._id, { fromPath: from, toPath: form.toPath, statusCode: form.statusCode });
      } else {
        await createRedirect({ fromPath: from, toPath: form.toPath, statusCode: form.statusCode });
      }
      load();
      setShowForm(false);
      setEditing(null);
      setForm({ fromPath: '', toPath: '', statusCode: 301 });
    } catch (err) {
      alert(err.response?.data?.message || 'Error');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this redirect?')) return;
    try {
      await deleteRedirect(id);
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Error');
    }
  };

  const openAdd = () => {
    setShowForm(true);
    setEditing(null);
    setForm({ fromPath: '', toPath: '', statusCode: 301 });
  };

  const openEdit = (r) => {
    setShowForm(true);
    setEditing(r);
    setForm({ fromPath: r.fromPath, toPath: r.toPath, statusCode: r.statusCode || 301 });
  };

  const inputClass = "rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2.5 text-white placeholder-[var(--credspy-muted)]/60 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 focus:outline-none transition w-full";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Redirect Manager</h1>
          <p className="mt-1 text-sm text-[var(--credspy-muted)]">Manage 301 redirects. Auto-created when slug changes.</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/20"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Add Redirect
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card-glass rounded-2xl border border-[var(--credspy-border)] p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--credspy-muted)] mb-1">From path (e.g. /cards/old-slug)</label>
            <input type="text" value={form.fromPath} onChange={(e) => setForm((f) => ({ ...f, fromPath: e.target.value }))} placeholder="/cards/old-slug" className={inputClass} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--credspy-muted)] mb-1">To URL (full URL or path)</label>
            <input type="text" value={form.toPath} onChange={(e) => setForm((f) => ({ ...f, toPath: e.target.value }))} placeholder="https://credspy.com/cards/new-slug" className={inputClass} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--credspy-muted)] mb-1">Status code</label>
            <select value={form.statusCode} onChange={(e) => setForm((f) => ({ ...f, statusCode: Number(e.target.value) }))} className={inputClass}>
              <option value={301}>301 - Permanent</option>
              <option value={302}>302 - Temporary</option>
            </select>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary px-5 py-2.5 rounded-xl font-semibold">Save</button>
            <button type="button" onClick={() => { setShowForm(false); setEditing(null); }} className="rounded-xl border border-[var(--credspy-border)] px-5 py-2.5 text-[var(--credspy-muted)] hover:bg-[var(--credspy-surface)] hover:text-white transition">Cancel</button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="card-glass rounded-2xl border border-[var(--credspy-border)] py-24 flex flex-col items-center justify-center">
          <div className="relative">
            <div className="h-12 w-12 rounded-full border-2 border-amber-500/20" />
            <div className="absolute inset-0 h-12 w-12 rounded-full border-2 border-transparent border-t-amber-500 animate-spin" />
          </div>
          <p className="mt-4 text-sm text-[var(--credspy-muted)]">Loading redirects…</p>
        </div>
      ) : (
        <div className="card-glass rounded-2xl border border-[var(--credspy-border)] overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[500px]">
            <thead>
              <tr className="border-b border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50">
                <th className="p-4 font-semibold text-white">From</th>
                <th className="p-4 font-semibold text-[var(--credspy-muted)]">To</th>
                <th className="p-4 font-semibold text-[var(--credspy-muted)]">Status</th>
                <th className="p-4 font-semibold text-[var(--credspy-muted)]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map((r) => (
                <tr key={r._id} className="border-b border-[var(--credspy-border)] hover:bg-[var(--credspy-surface)]/30 transition">
                  <td className="p-4 font-mono text-sm text-[var(--credspy-text)]">{r.fromPath}</td>
                  <td className="p-4 text-[var(--credspy-muted)] truncate max-w-xs">{r.toPath}</td>
                  <td className="p-4"><span className="inline-flex rounded-full bg-amber-500/20 px-2 py-0.5 text-xs font-medium text-amber-400">{r.statusCode || 301}</span></td>
                  <td className="p-4 flex gap-3">
                    <button type="button" onClick={() => openEdit(r)} className="text-amber-400 hover:text-amber-300 font-medium transition">Edit</button>
                    <button type="button" onClick={() => handleDelete(r._id)} className="text-red-400 hover:text-red-300 font-medium transition">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && !loading && (
            <div className="py-16 text-center text-[var(--credspy-muted)]">No redirects. Add one or they will be auto-created when slugs change.</div>
          )}
        </div>
      )}
    </div>
  );
}
