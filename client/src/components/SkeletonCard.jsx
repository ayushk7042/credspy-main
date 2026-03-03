export default function SkeletonCard({ type = 'card' }) {
  if (type === 'card') {
    return (
      <div className="rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] overflow-hidden animate-pulse">
        <div className="aspect-[2/1] bg-[var(--credspy-surface)]" />
        <div className="p-6 space-y-3">
          <div className="h-5 bg-[var(--credspy-surface)] rounded-lg w-3/4" />
          <div className="h-4 bg-[var(--credspy-surface)] rounded w-1/2" />
          <div className="h-4 bg-[var(--credspy-surface)] rounded w-1/3 mt-2" />
          <div className="h-4 bg-[var(--credspy-surface)] rounded w-24 mt-4" />
        </div>
      </div>
    );
  }
  if (type === 'blog') {
    return (
      <div className="rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] overflow-hidden animate-pulse">
        <div className="aspect-video bg-[var(--credspy-surface)]" />
        <div className="p-5 space-y-3">
          <div className="h-3 bg-[var(--credspy-surface)] rounded w-16" />
          <div className="h-5 bg-[var(--credspy-surface)] rounded w-full" />
          <div className="h-4 bg-[var(--credspy-surface)] rounded w-full" />
          <div className="h-4 bg-[var(--credspy-surface)] rounded w-2/3" />
          <div className="h-3 bg-[var(--credspy-surface)] rounded w-32 mt-2" />
        </div>
      </div>
    );
  }
  return null;
}
