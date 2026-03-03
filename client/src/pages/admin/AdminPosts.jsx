import { useState, useEffect } from 'react';
import { getPosts, createPost, updatePost, deletePost } from '../../api';
import AdminSeoTab from '../../components/admin/AdminSeoTab';

export default function AdminPosts() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formTab, setFormTab] = useState('details');
  const [form, setForm] = useState({ title: '', category: '', description: '', author: 'Admin', image: null });

  const load = () => { setLoading(true); getPosts().then((r) => setList(r.data || [])).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const openAdd = () => { setShowForm(true); setEditing(null); setForm({ title: '', category: '', description: '', author: 'Admin', image: null }); };
  const openEdit = (p) => { setShowForm(true); setEditing(p._id); setForm({ title: p.title || '', category: p.category || '', description: p.description || '', author: p.author || 'Admin', image: null }); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('title', form.title);
    fd.append('category', form.category || 'General');
    fd.append('description', form.description);
    fd.append('author', form.author);
    if (form.image) fd.append('image', form.image);
    try {
      if (editing) await updatePost(editing, fd); else await createPost(fd);
      load(); setShowForm(false); setEditing(null);
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return;
    try { await deletePost(id); load(); } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Blog Posts</h1>
      <button type="button" onClick={openAdd} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-600 transition-colors shadow-lg hover:shadow-amber-500/30">
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
        Add Post
      </button>
      {showForm && (
        <div className="mt-6 card-glass rounded-2xl border border-[var(--credspy-border)] p-6 sm:p-8">
          <div className="flex gap-2 border-b border-[var(--credspy-border)] pb-4 mb-6">
            <button type="button" onClick={() => setFormTab('details')} className={`px-4 py-2 rounded-xl text-sm font-medium transition ${formTab === 'details' ? 'bg-amber-500/25 text-amber-400' : 'text-[var(--credspy-muted)] hover:text-white'}`}>Details</button>
            {editing && (<button type="button" onClick={() => setFormTab('seo')} className={`px-4 py-2 rounded-xl text-sm font-medium transition ${formTab === 'seo' ? 'bg-amber-500/25 text-amber-400' : 'text-[var(--credspy-muted)] hover:text-white'}`}>SEO</button>)}
          </div>
          {formTab === 'details' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Title" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2.5 text-white placeholder-[var(--credspy-muted)]/60 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 focus:outline-none" required />
              <input type="text" placeholder="Category" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2.5 text-white placeholder-[var(--credspy-muted)]/60 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 focus:outline-none" />
              <textarea placeholder="Description / Content" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={4} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2.5 text-white placeholder-[var(--credspy-muted)]/60 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 focus:outline-none" required />
              <input type="text" placeholder="Author" value={form.author} onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2.5 text-white placeholder-[var(--credspy-muted)]/60 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 focus:outline-none" />
              <div>
                <label className="block text-sm text-[var(--credspy-muted)] mb-1">Image</label>
                <input type="file" accept="image/*" onChange={(e) => setForm((f) => ({ ...f, image: e.target.files?.[0] || null }))} className="text-sm text-[var(--credspy-muted)] file:mr-3 file:rounded-lg file:border-0 file:bg-amber-500/20 file:px-4 file:py-2 file:text-amber-400 file:cursor-pointer" />
              </div>
              <div className="flex gap-2"><button type="submit" className="btn-primary px-6 py-2.5 rounded-xl font-semibold">Save</button><button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-[var(--credspy-border)] px-5 py-2.5 text-[var(--credspy-muted)] hover:bg-[var(--credspy-surface)] hover:text-white transition">Cancel</button></div>
            </form>
          )}
          {formTab === 'seo' && editing && <AdminSeoTab entityType="post" entityId={editing} />}
        </div>
      )}
      {!loading && (
        <div className="mt-6 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-[var(--credspy-border)]"><th className="p-4 text-white">Title</th><th className="p-4 text-white">Category</th><th className="p-4 text-white">Actions</th></tr></thead>
            <tbody>
              {list.map((p) => (
                <tr key={p._id} className="border-b border-[var(--credspy-border)]">
                  <td className="p-4 text-[var(--credspy-text)]">{p.title}</td>
                  <td className="p-4 text-[var(--credspy-muted)]">{p.category}</td>
                  <td className="p-4 flex gap-2"><button type="button" onClick={() => openEdit(p)} className="text-amber-400 hover:underline">Edit</button><button type="button" onClick={() => handleDelete(p._id)} className="text-red-400 hover:underline">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
