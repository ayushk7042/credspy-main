import { useState } from 'react';
import { subscribeNewsletter } from '../api';

export default function NewsletterForm({ compact = false }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    setMessage('');
    try {
      await subscribeNewsletter({ email: email.trim() });
      setStatus('success');
      setMessage('Subscribed!');
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMessage(err.response?.data?.message || 'Try again.');
    }
  };

  if (compact) {
    return (
      <form onSubmit={handleSubmit} className="mt-2 flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="flex-1 rounded-lg border border-[var(--credspy-border)] bg-[var(--credspy-bg)] px-3 py-2 text-sm text-white placeholder:text-[var(--credspy-muted)] focus:border-amber-500 focus:outline-none"
        />
        <button type="submit" disabled={status === 'loading'} className="rounded-lg bg-amber-500/20 px-3 py-2 text-sm font-medium text-amber-400 hover:bg-amber-500/30">
          {status === 'loading' ? '…' : 'Go'}
        </button>
        {message && <span className={`text-xs ${status === 'error' ? 'text-red-400' : 'text-emerald-400'}`}>{message}</span>}
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-center">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white placeholder:text-[var(--credspy-muted)] focus:border-amber-500 focus:outline-none sm:w-80"
      />
      <button type="submit" disabled={status === 'loading'} className="btn-primary disabled:opacity-60">
        {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
      </button>
      {message && <p className={status === 'error' ? 'text-red-400' : 'text-emerald-400'}>{message}</p>}
    </form>
  );
}
