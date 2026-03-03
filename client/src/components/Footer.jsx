import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getSettings } from '../api';
import NewsletterForm from './NewsletterForm';

export default function Footer() {
  const [settings, setSettings] = useState({});

  useEffect(() => {
    getSettings().then((r) => setSettings(r.data || {})).catch(() => {});
  }, []);

  const currentYear = new Date().getFullYear();
  const quickLinks = [
    { to: '/cards', label: 'Credit Cards' },
    { to: '/compare', label: 'Compare Cards' },
    { to: '/banks', label: 'Banks' },
    { to: '/news', label: 'News' },
    { to: '/blog', label: 'Blog' },
  ];
  const companyLinks = [
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
    { to: '/cards', label: 'Best Cards' },
  ];
  const resourceLinks = [
    { to: '/about#faq', label: 'FAQs' },
    { to: '/news', label: 'Card News' },
    { to: '/blog', label: 'Guides' },
  ];

  const social = [
    settings.socialFacebook && { name: 'Facebook', url: settings.socialFacebook },
    settings.socialTwitter && { name: 'Twitter', url: settings.socialTwitter },
    settings.socialInstagram && { name: 'Instagram', url: settings.socialInstagram },
    settings.socialLinkedin && { name: 'LinkedIn', url: settings.socialLinkedin },
  ].filter(Boolean);

  return (
    <footer className="mt-auto border-t border-[var(--credspy-border)] bg-[var(--credspy-surface)] relative overflow-hidden">
      {/* Premium top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" />
      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-amber-500/20" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand + tagline + newsletter */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 text-xl font-bold text-[#0a0e17] shadow-lg shadow-amber-500/25 group-hover:shadow-amber-500/35 transition-shadow">
                C
              </div>
              <span className="text-2xl font-extrabold tracking-tight gradient-text">CredSpy</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--credspy-muted)]">
              {settings.siteTagline || 'Your trusted guide to the best credit cards, rewards, and offers. Compare and apply with confidence.'}
            </p>
            <div className="mt-8 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)]/50 p-6">
              <p className="text-sm font-semibold text-white">Stay updated with the best offers</p>
              <p className="mt-1 text-xs text-[var(--credspy-muted)]">New cards, exclusive deals & tips. No spam.</p>
              <div className="mt-4">
                <NewsletterForm compact />
              </div>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
              <ul className="mt-5 space-y-3">
                {quickLinks.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="text-sm text-[var(--credspy-muted)] transition hover:text-amber-400">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Company</h3>
              <ul className="mt-5 space-y-3">
                {companyLinks.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="text-sm text-[var(--credspy-muted)] transition hover:text-amber-400">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Resources</h3>
              <ul className="mt-5 space-y-3">
                {resourceLinks.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="text-sm text-[var(--credspy-muted)] transition hover:text-amber-400">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
                <ul className="mt-3 space-y-2">
                  <li>
                    <a href={`mailto:${settings.contactEmail || 'contact@credspy.com'}`} className="text-sm text-[var(--credspy-muted)] transition hover:text-amber-400">
                      {settings.contactEmail || 'contact@credspy.com'}
                    </a>
                  </li>
                  {settings.contactPhone && (
                    <li>
                      <a href={`tel:${settings.contactPhone}`} className="text-sm text-[var(--credspy-muted)] transition hover:text-amber-400">
                        {settings.contactPhone}
                      </a>
                    </li>
                  )}
                </ul>
                {social.length > 0 && (
                  <div className="mt-5 flex gap-3">
                    {social.map((s) => (
                      <a
                        key={s.name}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--credspy-card)] text-[var(--credspy-muted)] transition hover:bg-amber-500/20 hover:text-amber-400"
                        aria-label={s.name}
                      >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Trust strip - premium badges */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 border-t border-[var(--credspy-border)] pt-10">
          <span className="flex items-center gap-2.5 text-sm text-[var(--credspy-muted)]">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </span>
            Unbiased comparisons
          </span>
          <span className="flex items-center gap-2.5 text-sm text-[var(--credspy-muted)]">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </span>
            Secure & trusted
          </span>
          <span className="flex items-center gap-2.5 text-sm text-[var(--credspy-muted)]">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </span>
            Updated offers
          </span>
          <span className="flex items-center gap-2.5 text-sm text-[var(--credspy-muted)]">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
            </span>
            500+ cards compared
          </span>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--credspy-border)] pt-8">
          <p className="text-sm text-[var(--credspy-muted)]">
            © {currentYear} CredSpy. All rights reserved.
          </p>
          <p className="max-w-md text-right text-xs text-[var(--credspy-muted)]">
            We may earn a commission when you apply through our links. This does not affect our recommendations.
          </p>
        </div>
      </div>
    </footer>
  );
}
