// import { useState, useEffect } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { IconCreditCard } from '../components/HeroIcons';

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [searchOpen, setSearchOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');
//   const location = useLocation();
//   const navigate = useNavigate();
//   const isActive = (path) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 24);
//     window.addEventListener('scroll', onScroll);
//     return () => window.removeEventListener('scroll', onScroll);
//   }, []);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (searchQuery.trim()) navigate(`/cards?search=${encodeURIComponent(searchQuery.trim())}`);
//     setSearchOpen(false);
//     setSearchQuery('');
//     setOpen(false);
//   };

//   const nav = [
//     { to: '/', label: 'Home' },
//     { to: '/cards', label: 'Credit Cards' },
//     { to: '/compare', label: 'Compare' },
//     { to: '/banks', label: 'Banks' },
//     { to: '/news', label: 'News' },
//     { to: '/blog', label: 'Blog' },
//     { to: '/about', label: 'About' },
//     { to: '/contact', label: 'Contact' },
//   ];

//   return (
//     <>
//       {/* Top trust bar - premium */}
//       <div className="hidden lg:block border-b border-[var(--credspy-border)] bg-gradient-to-r from-[var(--credspy-bg-elevated)] to-[var(--credspy-surface)]">
//         <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 text-xs sm:px-6">
//           <div className="flex items-center gap-8 text-[var(--credspy-muted)]">
//             <span className="flex items-center gap-2">
//               <span className="flex h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/30" />
//               Unbiased comparisons
//             </span>
//             <span className="flex items-center gap-2">
//               <svg className="h-4 w-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
//               Updated daily
//             </span>
//             <span className="flex items-center gap-2">
//               <svg className="h-4 w-4 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
//               Trusted by 10k+ users
//             </span>
//           </div>
//           <div className="flex items-center gap-6">
//             <Link to="/contact" className="text-[var(--credspy-muted)] hover:text-amber-400 transition-colors">Help & Support</Link>
//             <Link to="/about" className="text-[var(--credspy-muted)] hover:text-amber-400 transition-colors">About Us</Link>
//           </div>
//         </div>
//       </div>

//       {/* Main header - glass premium */}
//       <header
//         className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled
//             ? 'border-[var(--credspy-border)] bg-[var(--credspy-bg)]/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.25)]'
//             : 'border-[var(--credspy-border)] bg-[var(--credspy-bg)]/80 backdrop-blur-lg'
//           }`}
//       >
//         <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:py-3.5">
//           <Link to="/" className="flex items-center gap-3 shrink-0 group">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 text-lg font-bold text-[#0a0e17] shadow-lg shadow-amber-500/30 transition group-hover:shadow-amber-500/40">
//               <IconCreditCard className="h-6 w-6 text-[#0a0e17]" />
//             </div>
//             <span className="text-xl font-extrabold tracking-tight gradient-text sm:text-2xl">CredSpy</span>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex items-center gap-1">
//             <Link to="/" className={`relative px-4 py-2.5 text-sm font-semibold transition-all duration-200 rounded-xl ${isActive('/') && location.pathname === '/' ? 'text-amber-400 bg-amber-500/10' : 'text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white'}`}>
//               Home
//             </Link>

//             {/* Credit Cards Dropdown */}
//             <div className="relative group">
//               <Link to="/cards" className={`relative flex items-center gap-1 px-4 py-2.5 text-sm font-semibold transition-all duration-200 rounded-xl ${isActive('/cards') ? 'text-amber-400 bg-amber-500/10' : 'text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white'}`}>
//                 Credit Cards
//                 <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
//               </Link>

//               <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 w-[400px]">
//                 <div className="bg-slate-900 border border-slate-700/50 rounded-2xl shadow-2xl p-4 grid grid-cols-2 gap-2 backdrop-blur-xl">
//                   <Link to="/cards?category=premium" className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-800 transition">
//                     <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg></div>
//                     <div><p className="font-semibold text-white text-sm">Premium Cards</p><p className="text-xs text-slate-400 mt-0.5">Lounge & Golf benefits</p></div>
//                   </Link>
//                   <Link to="/cards?category=rewards" className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-800 transition">
//                     <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></svg></div>
//                     <div><p className="font-semibold text-white text-sm">Rewards & Cashback</p><p className="text-xs text-slate-400 mt-0.5">Maximum value back</p></div>
//                   </Link>
//                   <Link to="/cards?category=travel" className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-800 transition">
//                     <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-500"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>
//                     <div><p className="font-semibold text-white text-sm">Travel Cards</p><p className="text-xs text-slate-400 mt-0.5">Airlines & Hotels</p></div>
//                   </Link>
//                   <Link to="/cards" className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-800 transition border border-dashed border-slate-600">
//                     <div className="w-10 h-10 rounded-lg border border-slate-600 flex items-center justify-center text-slate-400"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg></div>
//                     <div><p className="font-semibold text-white text-sm">View All Cards</p><p className="text-xs text-amber-500 mt-0.5 font-medium">Compare {'>'}</p></div>
//                   </Link>
//                 </div>
//               </div>
//             </div>

//             <Link to="/compare" className={`relative px-4 py-2.5 text-sm font-semibold transition-all duration-200 rounded-xl ${isActive('/compare') ? 'text-amber-400 bg-amber-500/10' : 'text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white'}`}>Compare</Link>
//             <Link to="/news" className={`relative px-4 py-2.5 text-sm font-semibold transition-all duration-200 rounded-xl ${isActive('/news') ? 'text-amber-400 bg-amber-500/10' : 'text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white'}`}>News</Link>
//             <Link to="/blog" className={`relative px-4 py-2.5 text-sm font-semibold transition-all duration-200 rounded-xl ${isActive('/blog') ? 'text-amber-400 bg-amber-500/10' : 'text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white'}`}>Blog</Link>
//           </nav>

//           <div className="flex items-center gap-3 shrink-0">
//             <button
//               type="button"
//               onClick={() => setSearchOpen(true)}
//               className="hidden sm:flex items-center gap-2 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-card)]/80 px-4 py-2.5 text-sm text-[var(--credspy-muted)] hover:border-amber-500/40 hover:text-white transition-all"
//               aria-label="Search cards"
//             >
//               <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
//               <span>Search cards...</span>
//             </button>
//             <Link
//               to="/admin"
//               className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-amber-500/50 bg-amber-500/15 px-4 py-2.5 text-sm font-semibold text-amber-400 transition hover:bg-amber-500/25 hover:border-amber-500/70"
//             >
//               <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
//               Admin
//             </Link>
//             <button
//               type="button"
//               className="lg:hidden flex h-11 w-11 items-center justify-center rounded-xl text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white transition"
//               onClick={() => setOpen(true)}
//               aria-label="Open menu"
//             >
//               <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* Search overlay */}
//       <div
//         className={`fixed inset-0 z-[70] bg-[var(--credspy-bg)]/95 backdrop-blur-xl transition-opacity duration-300 ${searchOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
//         aria-hidden={!searchOpen}
//       >
//         <div className="flex flex-col items-center justify-start pt-[20vh] px-4">
//           <form onSubmit={handleSearch} className="w-full max-w-2xl">
//             <div className="relative flex items-center rounded-2xl border-2 border-[var(--credspy-border)] bg-[var(--credspy-card)] focus-within:border-amber-500 transition-colors">
//               <svg className="ml-5 h-5 w-5 text-[var(--credspy-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
//               <input
//                 type="text"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 placeholder="Search credit cards by name, bank, rewards..."
//                 className="flex-1 bg-transparent px-4 py-4 text-lg text-white placeholder:text-[var(--credspy-muted)] focus:outline-none"
//                 autoFocus
//               />
//               <button type="submit" className="mr-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-[#0a0e17] hover:bg-amber-400 transition">Search</button>
//             </div>
//           </form>
//           <button
//             type="button"
//             onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
//             className="mt-6 text-sm text-[var(--credspy-muted)] hover:text-white transition"
//           >
//             Close
//           </button>
//         </div>
//       </div>

//       {/* Mobile overlay menu - full screen premium */}
//       <div
//         className={`fixed inset-0 z-[60] bg-[var(--credspy-bg)] transition-all duration-300 lg:hidden ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
//         aria-hidden={!open}
//       >
//         <div className="flex flex-col h-full">
//           <div className="flex items-center justify-between border-b border-[var(--credspy-border)] px-4 py-4 bg-[var(--credspy-surface)]">
//             <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
//               <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-lg font-bold text-[#0a0e17]"><IconCreditCard className="h-5 w-5 text-[#0a0e17]" /></div>
//               <span className="text-xl font-bold gradient-text">CredSpy</span>
//             </Link>
//             <button type="button" className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white" onClick={() => setOpen(false)} aria-label="Close menu">
//               <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
//             </button>
//           </div>
//           <nav className="flex-1 overflow-y-auto p-4 space-y-1">
//             {nav.map(({ to, label }) => (
//               <Link
//                 key={to}
//                 to={to}
//                 onClick={() => setOpen(false)}
//                 className={`flex rounded-xl px-4 py-3.5 text-base font-semibold transition ${isActive(to) ? 'bg-amber-500/15 text-amber-400' : 'text-[var(--credspy-text)] hover:bg-[var(--credspy-card)]'}`}
//               >
//                 {label}
//               </Link>
//             ))}
//             <button type="button" onClick={() => { setOpen(false); setSearchOpen(true); }} className="w-full flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-[var(--credspy-text)] hover:bg-[var(--credspy-card)]">
//               <svg className="h-5 w-5 text-[var(--credspy-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
//               Search cards
//             </button>
//             <Link to="/admin" onClick={() => setOpen(false)} className="mt-4 flex items-center gap-2 rounded-xl border border-amber-500/50 bg-amber-500/15 px-4 py-3.5 text-amber-400 font-semibold">
//               <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
//               Admin Panel
//             </Link>
//           </nav>
//         </div>
//       </div>
//     </>
//   );
// }






import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { IconCreditCard } from '../components/HeroIcons';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = (path) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/cards?search=${encodeURIComponent(searchQuery.trim())}`);
    setSearchOpen(false);
    setSearchQuery('');
    setOpen(false);
  };

  const nav = [
    { to: '/', label: 'Home' },
    { to: '/cards', label: 'Credit Cards' },
    { to: '/compare', label: 'Compare' },
    { to: '/banks', label: 'Banks' },
    { to: '/news', label: 'News' },
    { to: '/blog', label: 'Blog' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      {/* Top trust bar - premium */}
      <div className="hidden lg:block border-b border-[var(--credspy-border)] bg-gradient-to-r from-[var(--credspy-bg-elevated)] to-[var(--credspy-surface)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 text-xs sm:px-6">
          <div className="flex items-center gap-8 text-[var(--credspy-muted)]">
            <span className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/30" />
              Unbiased comparisons
            </span>
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Updated daily
            </span>
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              Trusted by 10k+ users
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/contact" className="text-[var(--credspy-muted)] hover:text-amber-400 transition-colors">Help & Support</Link>
            <Link to="/about" className="text-[var(--credspy-muted)] hover:text-amber-400 transition-colors">About Us</Link>
          </div>
        </div>
      </div>

      {/* Main header - glass premium */}
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-[var(--credspy-border)] bg-[var(--credspy-bg)]/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.25)]'
            : 'border-[var(--credspy-border)] bg-[var(--credspy-bg)]/80 backdrop-blur-lg'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:py-3.5">
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 text-lg font-bold text-[#0a0e17] shadow-lg shadow-amber-500/30 transition group-hover:shadow-amber-500/40">
              <IconCreditCard className="h-6 w-6 text-[#0a0e17]" />
            </div>
            <span className="text-xl font-extrabold tracking-tight gradient-text sm:text-2xl">CredSpy</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {nav.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`relative rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  isActive(to)
                    ? 'text-amber-400 bg-amber-500/10'
                    : 'text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white'
                }`}
              >
                {label}
                {isActive(to) && (
                  <span className="absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-amber-500" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden sm:flex items-center gap-2 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-card)]/80 px-4 py-2.5 text-sm text-[var(--credspy-muted)] hover:border-amber-500/40 hover:text-white transition-all"
              aria-label="Search cards"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <span>Search cards...</span>
            </button>
            <Link
              to="/admin"
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-amber-500/50 bg-amber-500/15 px-4 py-2.5 text-sm font-semibold text-amber-400 transition hover:bg-amber-500/25 hover:border-amber-500/70"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              Admin
            </Link>
            <button
              type="button"
              className="lg:hidden flex h-11 w-11 items-center justify-center rounded-xl text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white transition"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </div>
      </header>

      {/* Search overlay */}
      <div
        className={`fixed inset-0 z-[70] bg-[var(--credspy-bg)]/95 backdrop-blur-xl transition-opacity duration-300 ${searchOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!searchOpen}
      >
        <div className="flex flex-col items-center justify-start pt-[20vh] px-4">
          <form onSubmit={handleSearch} className="w-full max-w-2xl">
            <div className="relative flex items-center rounded-2xl border-2 border-[var(--credspy-border)] bg-[var(--credspy-card)] focus-within:border-amber-500 transition-colors">
              <svg className="ml-5 h-5 w-5 text-[var(--credspy-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search credit cards by name, bank, rewards..."
                className="flex-1 bg-transparent px-4 py-4 text-lg text-white placeholder:text-[var(--credspy-muted)] focus:outline-none"
                autoFocus
              />
              <button type="submit" className="mr-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-[#0a0e17] hover:bg-amber-400 transition">Search</button>
            </div>
          </form>
          <button
            type="button"
            onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
            className="mt-6 text-sm text-[var(--credspy-muted)] hover:text-white transition"
          >
            Close
          </button>
        </div>
      </div>

      {/* Mobile overlay menu - full screen premium */}
      <div
        className={`fixed inset-0 z-[60] bg-[var(--credspy-bg)] transition-all duration-300 lg:hidden ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between border-b border-[var(--credspy-border)] px-4 py-4 bg-[var(--credspy-surface)]">
            <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-lg font-bold text-[#0a0e17]"><IconCreditCard className="h-5 w-5 text-[#0a0e17]" /></div>
              <span className="text-xl font-bold gradient-text">CredSpy</span>
            </Link>
            <button type="button" className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white" onClick={() => setOpen(false)} aria-label="Close menu">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {nav.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={`flex rounded-xl px-4 py-3.5 text-base font-semibold transition ${isActive(to) ? 'bg-amber-500/15 text-amber-400' : 'text-[var(--credspy-text)] hover:bg-[var(--credspy-card)]'}`}
              >
                {label}
              </Link>
            ))}
            <button type="button" onClick={() => { setOpen(false); setSearchOpen(true); }} className="w-full flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-[var(--credspy-text)] hover:bg-[var(--credspy-card)]">
              <svg className="h-5 w-5 text-[var(--credspy-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              Search cards
            </button>
            <Link to="/admin" onClick={() => setOpen(false)} className="mt-4 flex items-center gap-2 rounded-xl border border-amber-500/50 bg-amber-500/15 px-4 py-3.5 text-amber-400 font-semibold">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              Admin Panel
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
}
