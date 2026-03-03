import { useState, useEffect } from 'react';
import { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } from '../../api';

export default function AdminTestimonials() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', role: '', company: '', content: '', rating: 5, order: 0, isActive: true, image: null });

  const load = () => { setLoading(true); getTestimonials().then((r) => setList(r.data || [])).catch(() => setList([])).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const openAdd = () => { setShowForm(true); setEditing(null); setForm({ name: '', role: '', company: '', content: '', rating: 5, order: 0, isActive: true, image: null }); };
  const openEdit = (t) => { setShowForm(true); setEditing(t._id); setForm({ name: t.name || '', role: t.role || '', company: t.company || '', content: t.content || '', rating: t.rating || 5, order: t.order || 0, isActive: t.isActive !== false, image: null }); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('name', form.name);
    fd.append('content', form.content);
    fd.append('rating', String(form.rating));
    fd.append('order', String(form.order));
    fd.append('isActive', form.isActive);
    if (form.role) fd.append('role', form.role);
    if (form.company) fd.append('company', form.company);
    if (form.image) fd.append('image', form.image);
    try {
      if (editing) await updateTestimonial(editing, fd); else await createTestimonial(fd);
      load(); setShowForm(false); setEditing(null);
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return;
    try { await deleteTestimonial(id); load(); } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Testimonials</h1>
      <button type="button" onClick={openAdd} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-600 transition-colors shadow-lg hover:shadow-amber-500/30">
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
        Add Testimonial
      </button>
      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-6 space-y-4">
          <input type="text" placeholder="Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" required />
          <input type="text" placeholder="Role" value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" />
          <input type="text" placeholder="Company" value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" />
          <textarea placeholder="Content" value={form.content} onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))} rows={3} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" required />
          <div className="flex gap-4 items-center">
            <label className="text-white">Rating</label>
            <select value={form.rating} onChange={(e) => setForm((f) => ({ ...f, rating: Number(e.target.value) }))} className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white">
              {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} ★</option>)}
            </select>
            <input type="number" placeholder="Order" value={form.order} onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) || 0 }))} className="w-24 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" />
          </div>
          <label className="flex items-center gap-2 text-white"><input type="checkbox" checked={form.isActive} onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))} /> Active</label>
          <input type="file" accept="image/*" onChange={(e) => setForm((f) => ({ ...f, image: e.target.files?.[0] || null }))} className="text-sm text-[var(--credspy-muted)]" />
          <div className="flex gap-2"><button type="submit" className="btn-primary">Save</button><button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-[var(--credspy-border)] px-4 py-2 text-[var(--credspy-muted)]">Cancel</button></div>
        </form>
      )}
      {!loading && list.length > 0 && (
        <div className="mt-6 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-[var(--credspy-border)]"><th className="p-4 text-white">Name</th><th className="p-4 text-white">Content</th><th className="p-4 text-white">Rating</th><th className="p-4 text-white">Actions</th></tr></thead>
            <tbody>
              {list.map((t) => (
                <tr key={t._id} className="border-b border-[var(--credspy-border)]">
                  <td className="p-4 text-[var(--credspy-text)]">{t.name}</td>
                  <td className="p-4 text-[var(--credspy-muted)] max-w-xs truncate">{t.content}</td>
                  <td className="p-4 text-amber-500">{'★'.repeat(t.rating)}</td>
                  <td className="p-4 flex gap-2"><button type="button" onClick={() => openEdit(t)} className="text-amber-400 hover:underline">Edit</button><button type="button" onClick={() => handleDelete(t._id)} className="text-red-400 hover:underline">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
