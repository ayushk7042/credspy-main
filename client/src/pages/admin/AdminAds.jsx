import { useState, useEffect } from 'react';
import { getAds, createAd, updateAd, deleteAd } from '../../api';
import { proxiedImage } from '../../utils/proxyImage';

export default function AdminAds() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', slot: 'sidebar', type: 'banner', link: '', image: null, script: '', html: '', isActive: true, order: 0 });

  const load = () => { 
    setLoading(true);
    getAds().then((r) => {
      console.debug('AdminAds.load:', r.data);
      setList(r.data || []);
    }).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const openAdd = () => { setShowForm(true); setEditing(null); setForm({ title: '', slot: 'sidebar', type: 'banner', link: '', image: null, script: '', html: '', isActive: true, order: 0 }); };
  const openEdit = (a) => { setShowForm(true); setEditing(a._id); setForm({ title: a.title || '', slot: a.slot || 'sidebar', type: a.type || 'banner', link: a.link || '', image: null, script: a.script || '', html: a.html || '', isActive: a.isActive !== false, order: a.order || 0 }); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('title', form.title);
    fd.append('slot', form.slot);
    fd.append('type', form.type);
    fd.append('isActive', form.isActive);
    fd.append('order', String(form.order));
    if (form.link) fd.append('link', form.link);
    if (form.script) fd.append('script', form.script);
    if (form.html) fd.append('html', form.html);
    if (form.image) fd.append('image', form.image);
    try {
      if (editing) await updateAd(editing, fd); else await createAd(fd);
      load(); setShowForm(false); setEditing(null);
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return;
    try { await deleteAd(id); load(); } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Ads</h1>
      {!loading && list.length > 0 && (
        <div className="mt-4">
          <h2 className="text-sm text-[var(--credspy-muted)]">Sidebar preview</h2>
          <div className="mt-3 space-y-2">
            {list.filter(a => a.slot === 'sidebar' && a.isActive).length > 0 ? (
              list.filter(a => a.slot === 'sidebar' && a.isActive).slice(0,3).map((a) => (
                <div key={a._id} className="rounded-lg overflow-hidden border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-2">
                  {a.type === 'banner' && a.image ? (
                    <a href={a.link || '#'} target="_blank" rel="noreferrer" className="block">
                      <img src={proxiedImage(a.image)} alt={a.title || 'Ad'} className="w-full h-auto object-cover" />
                    </a>
                  ) : a.type === 'script' && a.script ? (
                    <div dangerouslySetInnerHTML={{ __html: a.script }} />
                  ) : a.type === 'html' && a.html ? (
                    <div className="p-2" dangerouslySetInnerHTML={{ __html: a.html }} />
                  ) : (
                    <div className="text-[var(--credspy-muted)] p-2">No banner/html/script content</div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-[var(--credspy-muted)]">No active sidebar ads yet.</div>
            )}
          </div>
        </div>
      )}
      <button type="button" onClick={openAdd} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-600 transition-colors shadow-lg hover:shadow-amber-500/30">
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
        Add Ad
      </button>
      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-6 space-y-4">
          <input type="text" placeholder="Title" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" />
          <div className="flex gap-4 flex-wrap">
            <select value={form.slot} onChange={(e) => setForm((f) => ({ ...f, slot: e.target.value }))} className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white">
              <option value="header">Header</option>
              <option value="sidebar">Sidebar</option>
              <option value="footer">Footer</option>
              <option value="incontent">In-content</option>
              <option value="popup">Popup</option>
            </select>
            <select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))} className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white">
              <option value="banner">Banner</option>
              <option value="script">Script</option>
              <option value="html">HTML</option>
            </select>
            <input type="number" placeholder="Order" value={form.order} onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) || 0 }))} className="w-24 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" />
          </div>
          {form.type === 'banner' && (
            <>
              <input type="url" placeholder="Link URL" value={form.link} onChange={(e) => setForm((f) => ({ ...f, link: e.target.value }))} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" />
              <input type="file" accept="image/*" onChange={(e) => setForm((f) => ({ ...f, image: e.target.files?.[0] || null }))} className="text-sm text-[var(--credspy-muted)]" />
            </>
          )}
          {form.type === 'script' && <textarea placeholder="Script / embed code" value={form.script} onChange={(e) => setForm((f) => ({ ...f, script: e.target.value }))} rows={4} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white font-mono text-sm" />}
          {form.type === 'html' && <textarea placeholder="HTML" value={form.html} onChange={(e) => setForm((f) => ({ ...f, html: e.target.value }))} rows={4} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white font-mono text-sm" />}
          <label className="flex items-center gap-2 text-white"><input type="checkbox" checked={form.isActive} onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))} /> Active</label>
          <div className="flex gap-2"><button type="submit" className="btn-primary">Save</button><button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-[var(--credspy-border)] px-4 py-2 text-[var(--credspy-muted)]">Cancel</button></div>
        </form>
      )}
      {!loading && list.length > 0 && (
        <div className="mt-6 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-[var(--credspy-border)]"><th className="p-4 text-white">Title</th><th className="p-4 text-white">Slot</th><th className="p-4 text-white">Type</th><th className="p-4 text-white">Actions</th></tr></thead>
            <tbody>
              {list.map((a) => (
                <tr key={a._id} className="border-b border-[var(--credspy-border)]">
                  <td className="p-4 text-[var(--credspy-text)]">{a.title || '—'}</td>
                  <td className="p-4 text-[var(--credspy-muted)]">{a.slot}</td>
                  <td className="p-4 text-[var(--credspy-muted)]">{a.type}</td>
                  <td className="p-4 flex gap-2"><button type="button" onClick={() => openEdit(a)} className="text-amber-400 hover:underline">Edit</button><button type="button" onClick={() => handleDelete(a._id)} className="text-red-400 hover:underline">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
