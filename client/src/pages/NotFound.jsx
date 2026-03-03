import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-20">
      <div className="card-glass rounded-3xl border border-[var(--credspy-border)] p-12 sm:p-16 text-center max-w-md mx-auto animate-fade-in">
        <div className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-amber-500/10 border border-amber-500/20 mb-8">
          <span className="text-5xl font-extrabold gradient-text">404</span>
        </div>
        <h1 className="text-2xl font-bold text-white">Page not found</h1>
        <p className="mt-4 text-[var(--credspy-muted)] leading-relaxed">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <Link to="/" className="mt-8 inline-flex btn-primary">← Back to Home</Link>
      </div>
    </div>
  );
}
