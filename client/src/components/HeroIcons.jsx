/** Premium flat icons for credit card / comparison website - clear & visible */

const iconClass = "transition-transform duration-300";

export function IconCreditCard({ className = "w-12 h-12" }) {
  return (
    <svg className={`${iconClass} ${className}`} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="16" width="52" height="32" rx="8" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="6" y="28" width="52" height="10" fill="currentColor" fillOpacity="0.35" rx="2" />
      <rect x="14" y="48" width="28" height="5" rx="2.5" fill="currentColor" fillOpacity="0.5" />
      <rect x="14" y="20" width="18" height="6" rx="3" fill="currentColor" fillOpacity="0.4" />
    </svg>
  );
}

export function IconRewards({ className = "w-12 h-12" }) {
  return (
    <svg className={`${iconClass} ${className}`} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 6L38 22L54 26L38 30L32 46L26 30L10 26L26 22L32 6Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="32" cy="30" r="8" fill="currentColor" fillOpacity="0.5" />
      <circle cx="32" cy="30" r="4" fill="currentColor" />
    </svg>
  );
}

export function IconCompare({ className = "w-12 h-12" }) {
  return (
    <svg className={`${iconClass} ${className}`} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="22" height="36" rx="6" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="32" y="18" width="22" height="28" rx="6" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 26h6M18 32h10M18 38h8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M40 30h6M40 36h10M40 42h8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function IconSecure({ className = "w-12 h-12" }) {
  return (
    <svg className={`${iconClass} ${className}`} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 4L8 16V32C8 48 20 58 32 62C44 58 56 48 56 32V16L32 4Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M24 34L30 40L42 26" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconWallet({ className = "w-12 h-12" }) {
  return (
    <svg className={`${iconClass} ${className}`} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="14" width="56" height="38" rx="8" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 28h56" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="46" cy="42" r="10" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.5" />
      <path d="M50 42h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function IconCashback({ className = "w-12 h-12" }) {
  return (
    <svg className={`${iconClass} ${className}`} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="22" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M32 18v28M28 24c0 0 2-2 4-2s4 2 4 2M28 40c0 0 2 2 4 2s4-2 4-2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="32" r="5" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}

export function IconBank({ className = "w-12 h-12" }) {
  return (
    <svg className={`${iconClass} ${className}`} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 24L32 8L56 24V28H8V24Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M14 28V50M26 28V50M38 28V50M50 28V50" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M8 50h48" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}




function Feature({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
      <Icon className="w-6 h-6 text-amber-300" />
      <span className="text-sm font-semibold text-white">{label}</span>
    </div>
  );
}
