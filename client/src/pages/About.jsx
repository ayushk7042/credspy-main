import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getSettings, getFaqsPublic } from '../api';

export default function About() {
  const [settings, setSettings] = useState({});
  const [faqs, setFaqs] = useState([]);
  const [openFaqId, setOpenFaqId] = useState(null);

  useEffect(() => {
    getSettings().then((r) => setSettings(r.data || {})).catch(() => {});
    getFaqsPublic().then((r) => setFaqs(r.data || [])).catch(() => []);
  }, []);

  const values = [
    { title: 'Unbiased', desc: 'We compare cards from all major banks with no favoritism. Our recommendations are based on data and your needs.', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
    { title: 'Transparent', desc: 'We clearly disclose when we earn from referrals. Our editorial content is independent and aimed at helping you decide.', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' },
    { title: 'Up to date', desc: 'Rates, fees, and offers are reviewed regularly so you get accurate, current information before you apply.', icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' },
    { title: 'User first', desc: 'We design our comparisons and tools to save you time and help you choose the right card with confidence.', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="page-hero relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--credspy-bg)]" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400">
            About CredSpy
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            We help you find the <span className="gradient-text">right card</span>
          </h1>
          <p className="mt-6 text-lg text-[var(--credspy-muted)] max-w-2xl mx-auto">
            CredSpy is your trusted guide to comparing and choosing credit cards. We partner with banks and issuers to bring you updated offers and one-click apply links.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="section-title text-left">Our Mission</h2>
        <p className="mt-4 text-[var(--credspy-text)] leading-relaxed text-lg">
          {settings.aboutText || 'CredSpy helps you compare and choose the best credit cards. We partner with banks and issuers to bring you updated offers and one-click apply links. Our comparisons are designed to be clear and unbiased so you can make an informed decision.'}
        </p>
        <p className="mt-6 text-[var(--credspy-muted)]">
          To simplify credit card comparison and help users find the right card for rewards, fees, and benefits.
        </p>
      </section>

      {/* Values */}
      <section className="border-t border-[var(--credspy-border)] bg-[var(--credspy-surface)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="section-title">What We Stand For</h2>
            <p className="section-subtitle mx-auto max-w-xl">The principles that guide everything we do.</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div key={i} className="card-glass card-premium-hover rounded-2xl p-8 text-center border border-[var(--credspy-border)]">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={v.icon} /></svg>
                </div>
                <h3 className="mt-6 text-lg font-bold text-white">{v.title}</h3>
                <p className="mt-3 text-sm text-[var(--credspy-muted)] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle mx-auto max-w-xl">Quick answers to common questions.</p>
        </div>
        <div className="mt-12 space-y-3">
          {faqs.map((faq) => (
            <div
              key={faq._id}
              className="card-premium overflow-hidden rounded-2xl border-[var(--credspy-border)] transition-all"
            >
              <button
                type="button"
                onClick={() => setOpenFaqId(openFaqId === faq._id ? null : faq._id)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <h3 className="font-semibold text-white pr-4">{faq.question}</h3>
                <span className={`shrink-0 rounded-full bg-amber-500/20 p-1.5 text-amber-400 transition ${openFaqId === faq._id ? 'rotate-180' : ''}`}>
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </span>
              </button>
              {openFaqId === faq._id && (
                <div className="border-t border-[var(--credspy-border)] px-6 pb-5 pt-2">
                  <p className="text-sm text-[var(--credspy-muted)] leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        {faqs.length === 0 && (
          <div className="mt-12 rounded-2xl border border-dashed border-[var(--credspy-border)] bg-[var(--credspy-card)]/50 py-12 text-center">
            <p className="text-[var(--credspy-muted)]">No FAQs yet. Check back soon or <Link to="/contact" className="text-amber-400 hover:underline">contact us</Link>.</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="border-t border-[var(--credspy-border)] bg-[var(--credspy-surface)] py-16">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to find your card?</h2>
          <p className="mt-3 text-[var(--credspy-muted)]">Compare hundreds of offers and apply in minutes.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/cards" className="btn-primary">Explore Cards</Link>
            <Link to="/contact" className="btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>

      {/* Disclosure */}
      <div className="mx-auto max-w-4xl px-4 pb-12 pt-6">
        <p className="text-center text-sm text-[var(--credspy-muted)]">
          We may earn a commission when you apply through our links. This does not affect our editorial recommendations.
        </p>
      </div>
    </div>
  );
}
