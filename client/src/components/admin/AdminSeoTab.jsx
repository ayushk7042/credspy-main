import { useState, useEffect } from 'react';
import { getSeoMeta, upsertSeoMeta, getSeoScore } from '../../api';

const inputClass = "mt-1 w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2.5 text-white placeholder-[var(--credspy-muted)]/60 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 focus:outline-none transition text-sm";

export default function AdminSeoTab({ entityType, entityId, onSave, disabled }) {
  const [meta, setMeta] = useState({
    metaTitle: '',
    metaDescription: '',
    metaKeywords: '',
    focusKeyword: '',
    canonicalUrl: '',
    robots: 'index',
    ogTitle: '',
    ogDescription: '',
    ogImage: '',
    twitterTitle: '',
    twitterDescription: '',
    twitterImage: '',
    schemaEnabled: true,
    faqSchemaEnabled: false,
    reviewSchemaEnabled: false,
    breadcrumbEnabled: true,
    customJsonLd: '',
    sitemapPriority: 0.8,
    sitemapChangefreq: 'weekly',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [scoreData, setScoreData] = useState(null);

  useEffect(() => {
    if (!entityId) {
      setMeta((m) => ({ ...m, metaKeywords: '', focusKeyword: '' }));
      setLoading(false);
      return;
    }
    setLoading(true);
    getSeoMeta(entityType, entityId)
      .then((r) => {
        const d = r.data || {};
        setMeta({
          metaTitle: d.metaTitle || '',
          metaDescription: d.metaDescription || '',
          metaKeywords: Array.isArray(d.metaKeywords) ? d.metaKeywords.join(', ') : (d.metaKeywords || ''),
          focusKeyword: d.focusKeyword || '',
          canonicalUrl: d.canonicalUrl || '',
          robots: d.robots || 'index',
          ogTitle: d.ogTitle || '',
          ogDescription: d.ogDescription || '',
          ogImage: d.ogImage || '',
          twitterTitle: d.twitterTitle || '',
          twitterDescription: d.twitterDescription || '',
          twitterImage: d.twitterImage || '',
          schemaEnabled: d.schemaEnabled !== false,
          faqSchemaEnabled: !!d.faqSchemaEnabled,
          reviewSchemaEnabled: !!d.reviewSchemaEnabled,
          breadcrumbEnabled: d.breadcrumbEnabled !== false,
          customJsonLd: d.customJsonLd || '',
          sitemapPriority: d.sitemapPriority ?? 0.8,
          sitemapChangefreq: d.sitemapChangefreq || 'weekly',
        });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [entityType, entityId]);

  const refreshScore = () => {
    if (!entityId) return;
    getSeoScore(entityType, entityId)
      .then((r) => setScoreData(r.data))
      .catch(() => setScoreData(null));
  };

  useEffect(() => {
    if (entityId && !loading) refreshScore();
  }, [entityId, entityType, loading]);

  const handleChange = (k, v) => setMeta((m) => ({ ...m, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!entityId || disabled) return;
    setSaving(true);
    try {
      const payload = {
        ...meta,
        metaKeywords: typeof meta.metaKeywords === 'string' ? meta.metaKeywords.split(',').map((s) => s.trim()).filter(Boolean) : meta.metaKeywords,
      };
      await upsertSeoMeta(entityType, entityId, payload);
      refreshScore();
      onSave?.();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving SEO');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-8 flex justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-amber-500/30 border-t-amber-500" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {entityId && scoreData && (
        <div className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50 p-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-white">SEO Score</h4>
            <button type="button" onClick={refreshScore} className="text-xs text-amber-400 hover:text-amber-300">Refresh</button>
          </div>
          <div className="mt-2 flex items-center gap-4">
            <div className={`flex h-14 w-14 items-center justify-center rounded-full text-xl font-bold ${
              scoreData.score >= 80 ? 'bg-emerald-500/20 text-emerald-400' :
              scoreData.score >= 50 ? 'bg-amber-500/20 text-amber-400' : 'bg-red-500/20 text-red-400'
            }`}>
              {scoreData.score}
            </div>
            <div className="flex-1">
              {scoreData.warnings?.length > 0 && (
                <ul className="text-xs text-[var(--credspy-muted)] space-y-0.5">
                  {scoreData.warnings.slice(0, 3).map((w, i) => (
                    <li key={i}>• {w}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-[var(--credspy-muted)]">Meta Title</label>
          <input type="text" value={meta.metaTitle} onChange={(e) => handleChange('metaTitle', e.target.value)} placeholder="Auto from content if empty" className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--credspy-muted)]">Focus Keyword</label>
          <input type="text" value={meta.focusKeyword} onChange={(e) => handleChange('focusKeyword', e.target.value)} className={inputClass} />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-[var(--credspy-muted)]">Meta Description</label>
        <textarea value={meta.metaDescription} onChange={(e) => handleChange('metaDescription', e.target.value)} rows={2} placeholder="Auto from content if empty (155 chars)" className={inputClass} />
      </div>
      <div>
        <label className="block text-sm font-medium text-[var(--credspy-muted)]">Meta Keywords (comma-separated)</label>
        <input type="text" value={meta.metaKeywords} onChange={(e) => handleChange('metaKeywords', e.target.value)} className={inputClass} />
      </div>
      <div>
        <label className="block text-sm font-medium text-[var(--credspy-muted)]">Canonical URL</label>
        <input type="url" value={meta.canonicalUrl} onChange={(e) => handleChange('canonicalUrl', e.target.value)} placeholder="Leave empty for default" className={inputClass} />
      </div>
      <div>
        <label className="block text-sm font-medium text-[var(--credspy-muted)]">Robots</label>
        <select value={meta.robots} onChange={(e) => handleChange('robots', e.target.value)} className={inputClass}>
          <option value="index">index, follow</option>
          <option value="noindex">noindex, nofollow</option>
        </select>
      </div>
      <hr className="border-[var(--credspy-border)]" />
      <h4 className="text-sm font-semibold text-white">Open Graph</h4>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-[var(--credspy-muted)]">OG Title</label>
          <input type="text" value={meta.ogTitle} onChange={(e) => handleChange('ogTitle', e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--credspy-muted)]">OG Image URL</label>
          <input type="url" value={meta.ogImage} onChange={(e) => handleChange('ogImage', e.target.value)} className={inputClass} />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-[var(--credspy-muted)]">OG Description</label>
        <textarea value={meta.ogDescription} onChange={(e) => handleChange('ogDescription', e.target.value)} rows={2} className={inputClass} />
      </div>
      <hr className="border-[var(--credspy-border)]" />
      <h4 className="text-sm font-semibold text-white">Twitter Card</h4>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-[var(--credspy-muted)]">Twitter Title</label>
          <input type="text" value={meta.twitterTitle} onChange={(e) => handleChange('twitterTitle', e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--credspy-muted)]">Twitter Image URL</label>
          <input type="url" value={meta.twitterImage} onChange={(e) => handleChange('twitterImage', e.target.value)} className={inputClass} />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-[var(--credspy-muted)]">Twitter Description</label>
        <textarea value={meta.twitterDescription} onChange={(e) => handleChange('twitterDescription', e.target.value)} rows={2} className={inputClass} />
      </div>
      <hr className="border-[var(--credspy-border)]" />
      <h4 className="text-sm font-semibold text-white">Schema & Sitemap</h4>
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-white cursor-pointer">
          <input type="checkbox" checked={meta.schemaEnabled} onChange={(e) => handleChange('schemaEnabled', e.target.checked)} className="rounded border-[var(--credspy-border)] text-amber-500" />
          Schema enabled
        </label>
        <label className="flex items-center gap-2 text-white cursor-pointer">
          <input type="checkbox" checked={meta.faqSchemaEnabled} onChange={(e) => handleChange('faqSchemaEnabled', e.target.checked)} className="rounded border-[var(--credspy-border)] text-amber-500" />
          FAQ Schema
        </label>
        <label className="flex items-center gap-2 text-white cursor-pointer">
          <input type="checkbox" checked={meta.reviewSchemaEnabled} onChange={(e) => handleChange('reviewSchemaEnabled', e.target.checked)} className="rounded border-[var(--credspy-border)] text-amber-500" />
          Review Schema
        </label>
        <label className="flex items-center gap-2 text-white cursor-pointer">
          <input type="checkbox" checked={meta.breadcrumbEnabled} onChange={(e) => handleChange('breadcrumbEnabled', e.target.checked)} className="rounded border-[var(--credspy-border)] text-amber-500" />
          Breadcrumb
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-[var(--credspy-muted)]">Sitemap Priority (0–1)</label>
          <input type="number" step="0.1" min="0" max="1" value={meta.sitemapPriority} onChange={(e) => handleChange('sitemapPriority', parseFloat(e.target.value) || 0.8)} className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--credspy-muted)]">Sitemap Change Freq</label>
          <select value={meta.sitemapChangefreq} onChange={(e) => handleChange('sitemapChangefreq', e.target.value)} className={inputClass}>
            <option value="always">always</option>
            <option value="hourly">hourly</option>
            <option value="daily">daily</option>
            <option value="weekly">weekly</option>
            <option value="monthly">monthly</option>
            <option value="yearly">yearly</option>
            <option value="never">never</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-[var(--credspy-muted)]">Custom JSON-LD (advanced)</label>
        <textarea value={meta.customJsonLd} onChange={(e) => handleChange('customJsonLd', e.target.value)} rows={3} placeholder='{"@context":"https://schema.org",...}' className={inputClass} />
      </div>
      {entityId && (
        <div className="pt-2">
          <button type="submit" disabled={saving} className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60">
            {saving ? 'Saving…' : 'Save SEO'}
          </button>
        </div>
      )}
    </form>
  );
}
