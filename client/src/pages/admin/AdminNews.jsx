import { useState, useEffect } from 'react';
import { getNews, createNews, updateNews, deleteNews } from '../../api';
import AdminSeoTab from '../../components/admin/AdminSeoTab';

export default function AdminNews() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formTab, setFormTab] = useState('details');
  const [form, setForm] = useState({ title: '', summary: '', content: '', author: '', image: null });

  const load = () => { setLoading(true); getNews().then((r) => setList(r.data || [])).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const openAdd = () => { setShowForm(true); setEditing(null); setForm({ title: '', summary: '', content: '', author: '', image: null }); };
  const openEdit = (n) => { setShowForm(true); setEditing(n._id); setForm({ title: n.title || '', summary: n.summary || '', content: n.content || '', author: n.author || '', image: null }); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('title', form.title);
    fd.append('summary', form.summary);
    if (form.content) fd.append('content', form.content);
    if (form.author) fd.append('author', form.author);
    if (form.image) fd.append('image', form.image);
    try {
      if (editing) await updateNews(editing, fd); else await createNews(fd);
      load(); setShowForm(false); setEditing(null);
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return;
    try { await deleteNews(id); load(); } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const inputClass = "rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2.5 text-white placeholder-[var(--credspy-muted)]/60 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 focus:outline-none transition w-full";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">News</h1>
          <p className="mt-1 text-sm text-[var(--credspy-muted)]">Manage news articles</p>
        </div>
        <button type="button" onClick={openAdd} className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30">
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Add News
        </button>
      </div>

      {showForm && (
        <div className="card-glass rounded-2xl border border-[var(--credspy-border)] p-6 sm:p-8">
          <div className="flex gap-2 border-b border-[var(--credspy-border)] pb-4 mb-6">
            <button type="button" onClick={() => setFormTab('details')} className={`px-4 py-2 rounded-xl text-sm font-medium transition ${formTab === 'details' ? 'bg-amber-500/25 text-amber-400' : 'text-[var(--credspy-muted)] hover:text-white'}`}>Details</button>
            {editing && (<button type="button" onClick={() => setFormTab('seo')} className={`px-4 py-2 rounded-xl text-sm font-medium transition ${formTab === 'seo' ? 'bg-amber-500/25 text-amber-400' : 'text-[var(--credspy-muted)] hover:text-white'}`}>SEO</button>)}
          </div>
          {formTab === 'details' && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <input type="text" placeholder="Title" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className={inputClass} required />
              <textarea placeholder="Summary" value={form.summary} onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))} rows={2} className={inputClass} required />
              <textarea placeholder="Content" value={form.content} onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))} rows={4} className={inputClass} />
              <input type="text" placeholder="Author" value={form.author} onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))} className={inputClass} />
              <div>
                <label className="block text-sm text-[var(--credspy-muted)] mb-1">Image</label>
                <input type="file" accept="image/*" onChange={(e) => setForm((f) => ({ ...f, image: e.target.files?.[0] || null }))} className="text-sm text-[var(--credspy-muted)] file:mr-3 file:rounded-lg file:border-0 file:bg-amber-500/20 file:px-4 file:py-2 file:text-amber-400 file:cursor-pointer" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn-primary px-6 py-2.5 rounded-xl font-semibold">Save</button>
                <button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-[var(--credspy-border)] px-5 py-2.5 text-[var(--credspy-muted)] hover:bg-[var(--credspy-surface)] hover:text-white transition">Cancel</button>
              </div>
            </form>
          )}
          {formTab === 'seo' && editing && <AdminSeoTab entityType="news" entityId={editing} />}
        </div>
      )}

      {loading ? (
        <div className="card-glass rounded-2xl border border-[var(--credspy-border)] py-24 flex flex-col items-center justify-center">
          <div className="relative">
            <div className="h-12 w-12 rounded-full border-2 border-amber-500/20" />
            <div className="absolute inset-0 h-12 w-12 rounded-full border-2 border-transparent border-t-amber-500 animate-spin" />
          </div>
          <p className="mt-4 text-sm text-[var(--credspy-muted)]">Loading news…</p>
        </div>
      ) : (
        <div className="card-glass rounded-2xl border border-[var(--credspy-border)] overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[500px]">
            <thead>
              <tr className="border-b border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50">
                <th className="p-4 font-semibold text-white">Title</th>
                <th className="p-4 font-semibold text-[var(--credspy-muted)]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map((n) => (
                <tr key={n._id} className="border-b border-[var(--credspy-border)] hover:bg-[var(--credspy-surface)]/30 transition">
                  <td className="p-4 font-medium text-[var(--credspy-text)]">{n.title}</td>
                  <td className="p-4 flex gap-3">
                    <button type="button" onClick={() => openEdit(n)} className="text-amber-400 hover:text-amber-300 font-medium transition">Edit</button>
                    <button type="button" onClick={() => handleDelete(n._id)} className="text-red-400 hover:text-red-300 font-medium transition">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && <div className="py-16 text-center text-[var(--credspy-muted)]">No news yet</div>}
        </div>
      )}
    </div>
  );
}
