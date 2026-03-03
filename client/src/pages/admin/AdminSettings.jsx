import { useState, useEffect } from 'react';
import { getSettings, setSettingsBulk } from '../../api';

const GENERAL_FIELDS = [
  { key: 'siteName', label: 'Site name' },
  { key: 'siteTagline', label: 'Tagline' },
  { key: 'siteUrl', label: 'Site URL (e.g. https://credspy.com)' },
  { key: 'contactEmail', label: 'Contact email' },
  { key: 'contactPhone', label: 'Contact phone' },
  { key: 'aboutText', label: 'About text (full paragraph)', textarea: true },
  { key: 'socialFacebook', label: 'Facebook URL' },
  { key: 'socialTwitter', label: 'Twitter URL' },
  { key: 'socialInstagram', label: 'Instagram URL' },
  { key: 'socialLinkedin', label: 'LinkedIn URL' },
];

const GLOBAL_SEO_FIELDS = [
  { key: 'metaTitle', label: 'Default Meta Title' },
  { key: 'metaDescription', label: 'Default Meta Description', textarea: true },
  { key: 'metaKeywords', label: 'Default Meta Keywords (comma-separated)' },
  { key: 'organizationName', label: 'Organization Name' },
  { key: 'organizationLogo', label: 'Organization Logo URL' },
  { key: 'defaultOgImage', label: 'Default OG Image URL' },
  { key: 'defaultTwitterImage', label: 'Default Twitter Image URL' },
  { key: 'defaultRobots', label: 'Default Robots (index,follow or noindex,nofollow)' },
  { key: 'defaultCanonicalFormat', label: 'Default Canonical Format (e.g. trailing slash)' },
  { key: 'sitemapAutoEnable', label: 'Sitemap Auto-Enable (true/false)' },
  { key: 'schemaDefaultEnable', label: 'Schema Default Enable (true/false)' },
];

const ANALYTICS_FIELDS = [
  { key: 'googleAnalyticsId', label: 'Google Analytics ID (G-XXXXXXXXXX)' },
  { key: 'googleTagManagerId', label: 'Google Tag Manager ID (GTM-XXXXXXX)' },
  { key: 'metaPixelId', label: 'Meta Pixel ID' },
  { key: 'searchConsoleVerification', label: 'Google Search Console verification meta content' },
];

const TABS = [
  { id: 'general', label: 'General' },
  { id: 'seo', label: 'Global SEO' },
  { id: 'analytics', label: 'Analytics & Tracking' },
  { id: 'robots', label: 'robots.txt' },
];

export default function AdminSettings() {
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState('general');

  useEffect(() => {
    getSettings().then((r) => setSettings(r.data || {})).catch(() => setSettings({})).finally(() => setLoading(false));
  }, []);

  const handleChange = (key, value) => setSettings((s) => ({ ...s, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setSettingsBulk(settings);
      alert('Settings saved.');
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
    finally { setSaving(false); }
  };

  const inputClass = "mt-2 w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2.5 text-white placeholder-[var(--credspy-muted)]/60 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 focus:outline-none transition";

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="relative">
          <div className="h-12 w-12 rounded-full border-2 border-amber-500/20" />
          <div className="absolute inset-0 h-12 w-12 rounded-full border-2 border-transparent border-t-amber-500 animate-spin" />
        </div>
        <p className="mt-4 text-sm text-[var(--credspy-muted)]">Loading settings…</p>
      </div>
    );
  }

  const renderFields = (fields) => (
    <>
      {fields.map(({ key, label, textarea }) => (
        <div key={key}>
          <label className="block text-sm font-medium text-[var(--credspy-muted)]">{label}</label>
          {textarea ? (
            <textarea value={settings[key] || ''} onChange={(e) => handleChange(key, e.target.value)} rows={3} className={inputClass} />
          ) : (
            <input type="text" value={settings[key] || ''} onChange={(e) => handleChange(key, e.target.value)} className={inputClass} />
          )}
        </div>
      ))}
    </>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-[var(--credspy-muted)]">Site-wide settings. All SEO changes take effect immediately.</p>
      </div>

      <div className="flex gap-2 border-b border-[var(--credspy-border)] pb-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              tab === t.id ? 'bg-amber-500/25 text-amber-400' : 'text-[var(--credspy-muted)] hover:text-white hover:bg-[var(--credspy-surface)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="card-glass max-w-3xl rounded-2xl border border-[var(--credspy-border)] p-6 sm:p-8 space-y-5">
        {tab === 'general' && renderFields(GENERAL_FIELDS)}
        {tab === 'seo' && (
          <>
            {renderFields(GLOBAL_SEO_FIELDS)}
            <p className="text-xs text-[var(--credspy-muted)]">These values are used as defaults when page-level SEO fields are empty.</p>
          </>
        )}
        {tab === 'analytics' && renderFields(ANALYTICS_FIELDS)}
        {tab === 'robots' && (
          <div>
            <label className="block text-sm font-medium text-[var(--credspy-muted)] mb-2">robots.txt content</label>
            <p className="text-xs text-[var(--credspy-muted)] mb-2">Custom robots.txt. If empty, default (Allow all + Sitemap) is used. Sitemap line is auto-appended if missing.</p>
            <textarea
              value={settings.robotsTxt || ''}
              onChange={(e) => handleChange('robotsTxt', e.target.value)}
              rows={12}
              placeholder={`User-agent: *
Allow: /

Sitemap: https://credspy.com/api/sitemap.xml`}
              className={inputClass}
            />
          </div>
        )}
        <div className="pt-2">
          <button type="submit" disabled={saving} className="btn-primary px-6 py-2.5 rounded-xl font-semibold disabled:opacity-60 disabled:cursor-not-allowed">
            {saving ? <span className="flex items-center gap-2"><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" /> Saving…</span> : 'Save settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
