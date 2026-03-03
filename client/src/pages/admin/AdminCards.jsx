import { useState, useEffect } from 'react';
import { getCards, getCategories, getAffiliatesAdmin, createCard, updateCard, deleteCard } from '../../api';
import AdminSeoTab from '../../components/admin/AdminSeoTab';

export default function AdminCards() {
  const [cards, setCards] = useState([]);
  const [categories, setCategories] = useState([]);
  const [affiliates, setAffiliates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', bank: '', category: '', affiliate: '', fees: '', interestRate: '', applyLink: '', description: '', isFeatured: false, order: 0, image: null });
  const [rewards, setRewards] = useState('');
  const [benefits, setBenefits] = useState('');
  const [offers, setOffers] = useState('');
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [formTab, setFormTab] = useState('details');
  const limit = 15;

  const load = () => {
    setLoading(true);
    const params = { page, limit };
    if (search) params.search = search;
    getCards(params)
      .then((r) => {
        const data = r.data;
        if (Array.isArray(data)) {
          setCards(data);
          setTotal(data.length);
        } else {
          setCards(data?.cards || []);
          setTotal(data?.total || 0);
        }
      })
      .finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, [page, search]);
  useEffect(() => { getCategories().then((r) => setCategories(r.data || [])); getAffiliatesAdmin().then((r) => setAffiliates(r.data || [])); }, []);

  const openAdd = () => {
    setShowForm(true);
    setEditing(null);
    setForm({ title: '', bank: '', category: '', affiliate: '', fees: '', interestRate: '', applyLink: '', description: '', isFeatured: false, order: 0, image: null });
    setRewards(''); setBenefits(''); setOffers('');
  };
  const openEdit = (c) => {
    setShowForm(true);
    setEditing(c._id);
    setForm({
      title: c.title || '', bank: c.bank || '', category: c.category?._id || c.category || '', affiliate: c.affiliate?._id || c.affiliate || '',
      fees: c.fees || '', interestRate: c.interestRate || '', applyLink: c.applyLink || '', description: c.description || '',
      isFeatured: !!c.isFeatured, order: c.order || 0, image: null,
    });
    setRewards((c.rewards || []).join('\n')); setBenefits((c.benefits || []).join('\n')); setOffers((c.offers || []).join('\n'));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => { if (v != null && v !== '' && k !== 'image') fd.append(k, v); });
    if (form.image) fd.append('image', form.image);
    if (rewards.trim()) fd.append('rewards', rewards.trim().split('\n').filter(Boolean).join(','));
    if (benefits.trim()) fd.append('benefits', benefits.trim().split('\n').filter(Boolean).join(','));
    if (offers.trim()) fd.append('offers', offers.trim().split('\n').filter(Boolean).join(','));
    try {
      if (editing) await updateCard(editing, fd); else await createCard(fd);
      load(); setShowForm(false); setEditing(null);
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this card?')) return;
    try {
      await deleteCard(id);
      load();
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleSearch = (e) => { e.preventDefault(); setSearch(searchInput); setPage(1); };

  const inputClass = "rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2.5 text-white placeholder-[var(--credspy-muted)]/60 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 focus:outline-none transition w-full";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Cards</h1>
          <p className="mt-1 text-sm text-[var(--credspy-muted)]">Manage credit cards</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <form onSubmit={handleSearch} className="flex gap-2">
            <input type="text" value={searchInput} onChange={(e) => setSearchInput(e.target.value)} placeholder="Search cards..." className={`${inputClass} w-48 sm:w-56`} />
            <button type="submit" className="btn-primary py-2 px-4 rounded-xl text-sm font-semibold">Search</button>
            {search && <button type="button" onClick={() => { setSearch(''); setSearchInput(''); setPage(1); }} className="rounded-xl border border-[var(--credspy-border)] px-4 py-2 text-sm text-[var(--credspy-muted)] hover:bg-[var(--credspy-surface)] hover:text-white transition">Clear</button>}
          </form>
          <button type="button" onClick={openAdd} className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add Card
          </button>
        </div>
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
          <div className="grid gap-4 sm:grid-cols-2">
            <input type="text" placeholder="Bank" value={form.bank} onChange={(e) => setForm((f) => ({ ...f, bank: e.target.value }))} className={inputClass} />
            <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className={inputClass}>
              <option value="">Category</option>
              {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
          </div>
          <select value={form.affiliate} onChange={(e) => setForm((f) => ({ ...f, affiliate: e.target.value }))} className={inputClass}>
            <option value="">Affiliate (for tracking)</option>
            {affiliates.map((a) => <option key={a._id} value={a._id}>{a.name}</option>)}
          </select>
          <div className="grid gap-4 sm:grid-cols-2">
            <input type="text" placeholder="Fees" value={form.fees} onChange={(e) => setForm((f) => ({ ...f, fees: e.target.value }))} className={inputClass} />
            <input type="text" placeholder="Interest rate" value={form.interestRate} onChange={(e) => setForm((f) => ({ ...f, interestRate: e.target.value }))} className={inputClass} />
          </div>
          <input type="url" placeholder="Apply link" value={form.applyLink} onChange={(e) => setForm((f) => ({ ...f, applyLink: e.target.value }))} className={inputClass} />
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={2} className={inputClass} />
          <textarea placeholder="Rewards (one per line)" value={rewards} onChange={(e) => setRewards(e.target.value)} rows={2} className={inputClass} />
          <textarea placeholder="Benefits (one per line)" value={benefits} onChange={(e) => setBenefits(e.target.value)} rows={2} className={inputClass} />
          <textarea placeholder="Offers (one per line)" value={offers} onChange={(e) => setOffers(e.target.value)} rows={2} className={inputClass} />
          <div className="flex flex-wrap gap-4 items-center">
            <label className="flex items-center gap-2 text-white cursor-pointer">
              <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm((f) => ({ ...f, isFeatured: e.target.checked }))} className="rounded border-[var(--credspy-border)] text-amber-500 focus:ring-amber-500/30" />
              Featured
            </label>
            <input type="number" placeholder="Order" value={form.order} onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) || 0 }))} className={`${inputClass} w-24`} />
            <div>
              <label className="block text-sm text-[var(--credspy-muted)] mb-1">Image</label>
              <input type="file" accept="image/*" onChange={(e) => setForm((f) => ({ ...f, image: e.target.files?.[0] || null }))} className="text-sm text-[var(--credspy-muted)] file:mr-3 file:rounded-lg file:border-0 file:bg-amber-500/20 file:px-4 file:py-2 file:text-amber-400 file:cursor-pointer" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary px-6 py-2.5 rounded-xl font-semibold">Save</button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-[var(--credspy-border)] px-5 py-2.5 text-[var(--credspy-muted)] hover:bg-[var(--credspy-surface)] hover:text-white transition">Cancel</button>
          </div>
        </form>
          )}
          {formTab === 'seo' && editing && (
            <AdminSeoTab entityType="card" entityId={editing} onSave={() => {}} />
          )}
        </div>
      )}

      {loading ? (
        <div className="card-glass rounded-2xl border border-[var(--credspy-border)] py-24 flex flex-col items-center justify-center">
          <div className="relative">
            <div className="h-12 w-12 rounded-full border-2 border-amber-500/20" />
            <div className="absolute inset-0 h-12 w-12 rounded-full border-2 border-transparent border-t-amber-500 animate-spin" />
          </div>
          <p className="mt-4 text-sm text-[var(--credspy-muted)]">Loading cards…</p>
        </div>
      ) : (
        <div className="card-glass overflow-x-auto rounded-2xl border border-[var(--credspy-border)]">
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead>
              <tr className="border-b border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50">
                <th className="p-4 font-semibold text-white">Title</th>
                <th className="p-4 font-semibold text-[var(--credspy-muted)]">Bank</th>
                <th className="p-4 font-semibold text-[var(--credspy-muted)]">Featured</th>
                <th className="p-4 font-semibold text-[var(--credspy-muted)]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cards.map((c) => (
                <tr key={c._id} className="border-b border-[var(--credspy-border)] hover:bg-[var(--credspy-surface)]/30 transition">
                  <td className="p-4 font-medium text-[var(--credspy-text)]">{c.title}</td>
                  <td className="p-4 text-[var(--credspy-muted)]">{c.bank}</td>
                  <td className="p-4">{c.isFeatured ? <span className="inline-flex rounded-full bg-amber-500/20 px-2 py-0.5 text-xs font-medium text-amber-400">Yes</span> : '—'}</td>
                  <td className="p-4 flex gap-3">
                    <button type="button" onClick={() => openEdit(c)} className="text-amber-400 hover:text-amber-300 font-medium transition">Edit</button>
                    <button type="button" onClick={() => handleDelete(c._id)} className="text-red-400 hover:text-red-300 font-medium transition">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {total > limit && (
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 border-t border-[var(--credspy-border)]">
              <span className="text-sm text-[var(--credspy-muted)]">Page {page} of {Math.ceil(total / limit)} ({total} total)</span>
              <div className="flex gap-2">
                <button type="button" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="rounded-xl border border-[var(--credspy-border)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--credspy-surface)] disabled:opacity-50 disabled:cursor-not-allowed transition">Prev</button>
                <button type="button" disabled={page >= Math.ceil(total / limit)} onClick={() => setPage((p) => p + 1)} className="rounded-xl border border-[var(--credspy-border)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--credspy-surface)] disabled:opacity-50 disabled:cursor-not-allowed transition">Next</button>
              </div>
            </div>
          )}
          {cards.length === 0 && !loading && (
            <div className="py-16 text-center text-[var(--credspy-muted)]">No cards found</div>
          )}
        </div>
      )}
    </div>
  );
}
