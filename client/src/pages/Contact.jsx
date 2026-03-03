import { useState } from 'react';
import { Link } from 'react-router-dom';
import { submitContactForm } from '../api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(''); // '' | 'loading' | 'success' | 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setStatus('loading');
    try {
      await submitContactForm(form);
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="page-hero relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--credspy-bg)]" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400">
            Get in touch
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Contact Us</h1>
          <p className="mt-4 text-lg text-[var(--credspy-muted)]">Have a question or feedback? Send us a message and we’ll get back to you soon.</p>
        </div>
      </section>

      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <form onSubmit={handleSubmit} className="card-glass rounded-2xl p-8 sm:p-10 border border-[var(--credspy-border)]">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-white">Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="mt-2 w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white placeholder:text-[var(--credspy-muted)] focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white">Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                className="mt-2 w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white placeholder:text-[var(--credspy-muted)] focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white">Subject</label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                placeholder="General enquiry"
                className="mt-2 w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white placeholder:text-[var(--credspy-muted)] focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white">Message *</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                rows={5}
                placeholder="Your message..."
                className="mt-2 w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white placeholder:text-[var(--credspy-muted)] focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 resize-none"
                required
              />
            </div>
          </div>
          <div className="mt-8">
            <button type="submit" disabled={status === 'loading'} className="btn-primary w-full sm:w-auto px-8 py-4">
              {status === 'loading' ? 'Sending…' : 'Send Message'}
            </button>
            {status === 'success' && <p className="mt-4 text-emerald-400 font-medium">Message sent. We’ll get back to you soon.</p>}
            {status === 'error' && <p className="mt-4 text-red-400">Something went wrong. Please try again.</p>}
          </div>
        </form>
        <p className="mt-8 text-center text-sm text-[var(--credspy-muted)]">
          Prefer to read first? Check our <Link to="/about#faq" className="text-amber-400 hover:underline">FAQs</Link> or <Link to="/about" className="text-amber-400 hover:underline">About</Link> page.
        </p>
      </div>
    </div>
  );
}
