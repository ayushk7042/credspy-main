export default function SkeletonLoader({ type = 'spinner' }) {
  if (type === 'spinner') {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="relative">
          <div className="h-14 w-14 rounded-full border-2 border-amber-500/20" />
          <div className="absolute inset-0 h-14 w-14 rounded-full border-2 border-transparent border-t-amber-500 animate-spin" />
        </div>
        <p className="mt-4 text-sm text-[var(--credspy-muted)] animate-pulse">Loading...</p>
      </div>
    );
  }
  if (type === 'dots') {
    return (
      <div className="flex items-center justify-center gap-1.5 py-12">
        <span className="h-2 w-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '0ms' }} />
        <span className="h-2 w-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '150ms' }} />
        <span className="h-2 w-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    );
  }
  return null;
}
