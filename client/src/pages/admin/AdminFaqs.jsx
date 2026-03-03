import { useState, useEffect } from 'react';
import { getFaqs, createFaq, updateFaq, deleteFaq } from '../../api';

export default function AdminFaqs() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ question: '', answer: '', order: 0, isActive: true });

  const load = () => { setLoading(true); getFaqs().then((r) => setList(r.data || [])).catch(() => setList([])).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const openAdd = () => { setShowForm(true); setEditing(null); setForm({ question: '', answer: '', order: 0, isActive: true }); };
  const openEdit = (f) => { setShowForm(true); setEditing(f._id); setForm({ question: f.question || '', answer: f.answer || '', order: f.order || 0, isActive: f.isActive !== false }); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) await updateFaq(editing, form); else await createFaq(form);
      load(); setShowForm(false); setEditing(null);
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return;
    try { await deleteFaq(id); load(); } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">FAQs</h1>
      <button type="button" onClick={openAdd} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-600 transition-colors shadow-lg hover:shadow-amber-500/30">
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
        Add FAQ
      </button>
      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-6 space-y-4">
          <input type="text" placeholder="Question" value={form.question} onChange={(e) => setForm((f) => ({ ...f, question: e.target.value }))} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" required />
          <textarea placeholder="Answer" value={form.answer} onChange={(e) => setForm((f) => ({ ...f, answer: e.target.value }))} rows={3} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" required />
          <input type="number" placeholder="Order" value={form.order} onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) || 0 }))} className="w-24 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" />
          <label className="flex items-center gap-2 text-white"><input type="checkbox" checked={form.isActive} onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))} /> Active</label>
          <div className="flex gap-2"><button type="submit" className="btn-primary">Save</button><button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-[var(--credspy-border)] px-4 py-2 text-[var(--credspy-muted)]">Cancel</button></div>
        </form>
      )}
      {!loading && list.length > 0 && (
        <div className="mt-6 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-[var(--credspy-border)]"><th className="p-4 text-white">Question</th><th className="p-4 text-white">Order</th><th className="p-4 text-white">Actions</th></tr></thead>
            <tbody>
              {list.map((f) => (
                <tr key={f._id} className="border-b border-[var(--credspy-border)]">
                  <td className="p-4 text-[var(--credspy-text)]">{f.question}</td>
                  <td className="p-4 text-[var(--credspy-muted)]">{f.order}</td>
                  <td className="p-4 flex gap-2"><button type="button" onClick={() => openEdit(f)} className="text-amber-400 hover:underline">Edit</button><button type="button" onClick={() => handleDelete(f._id)} className="text-red-400 hover:underline">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
