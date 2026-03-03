// // import React from 'react';
// // import { Link } from 'react-router-dom';
// // import { Menu, X, CreditCard, ChevronDown } from 'lucide-react';
// // import { motion, AnimatePresence } from 'framer-motion';

// // const Navbar = () => {
// //     const [isOpen, setIsOpen] = React.useState(false);

// //     return (
// //         <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100 shadow-sm">
// //             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //                 <div className="flex justify-between items-center h-16">
// //                     <div className="flex items-center gap-2">
// //                         <CreditCard className="h-8 w-8 text-blue-900" />
// //                         <Link to="/" className="text-2xl font-bold text-blue-900 font-poppins tracking-tight">
// //                             Cred<span className="text-amber-500">Spy</span>
// //                         </Link>
// //                     </div>

// //                     {/* Desktop Menu */}
// //                     <div className="hidden md:flex space-x-8 items-center">
// //                         <Link to="/" className="text-gray-600 hover:text-blue-900 font-medium transition-colors">Home</Link>
// //                         <div className="relative group cursor-pointer">
// //                             <span className="flex items-center text-gray-600 hover:text-blue-900 font-medium transition-colors">
// //                                 Categories <ChevronDown className="h-4 w-4 ml-1" />
// //                             </span>
// //                             <div className="absolute top-full left-0 hidden group-hover:block bg-white shadow-xl rounded-lg p-4 w-48 mt-2">
// //                                 <Link to="/category/rewards" className="block py-2 text-gray-600 hover:text-blue-900">Rewards</Link>
// //                                 <Link to="/category/fuel" className="block py-2 text-gray-600 hover:text-blue-900">Fuel</Link>
// //                                 <Link to="/category/travel" className="block py-2 text-gray-600 hover:text-blue-900">Travel & Miles</Link>
// //                             </div>
// //                         </div>
// //                         <Link to="/reviews" className="text-gray-600 hover:text-blue-900 font-medium transition-colors">Reviews</Link>
// //                         <Link to="/news" className="text-gray-600 hover:text-blue-900 font-medium transition-colors">News</Link>
// //                     </div>

// //                     <div className="hidden md:flex">
// //                         <Link
// //                             to="/admin/login"
// //                             className="bg-blue-900 hover:bg-blue-800 text-white px-5 py-2 rounded-full font-medium transition-all transform hover:scale-105 shadow-md shadow-blue-900/20"
// //                         >
// //                             Partner / Admin
// //                         </Link>
// //                     </div>

// //                     {/* Mobile menu button */}
// //                     <div className="md:hidden flex items-center">
// //                         <button
// //                             onClick={() => setIsOpen(!isOpen)}
// //                             className="text-gray-600 hover:text-blue-900 focus:outline-none"
// //                         >
// //                             {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
// //                         </button>
// //                     </div>
// //                 </div>
// //             </div>

// //             {/* Mobile Menu */}
// //             <AnimatePresence>
// //                 {isOpen && (
// //                     <motion.div
// //                         initial={{ opacity: 0, height: 0 }}
// //                         animate={{ opacity: 1, height: 'auto' }}
// //                         exit={{ opacity: 0, height: 0 }}
// //                         className="md:hidden bg-white border-t border-gray-100"
// //                     >
// //                         <div className="px-4 pt-2 pb-4 space-y-1">
// //                             <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-900 hover:bg-blue-50">Home</Link>
// //                             <Link to="/category/rewards" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-900 hover:bg-blue-50">Rewards Cards</Link>
// //                             <Link to="/category/fuel" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-900 hover:bg-blue-50">Fuel Cards</Link>
// //                             <Link to="/reviews" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-900 hover:bg-blue-50">Reviews</Link>
// //                             <Link to="/news" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-900 hover:bg-blue-50">News</Link>
// //                             <Link to="/admin/login" className="block px-3 py-2 rounded-md text-base font-medium text-amber-500 hover:bg-amber-50">Partner Login</Link>
// //                         </div>
// //                     </motion.div>
// //                 )}
// //             </AnimatePresence>
// //         </nav>
// //     );
// // };

// // export default Navbar;










// import { useState, useEffect } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { IconCreditCard } from '../../components/HeroIcons';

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
//         className={`sticky top-0 z-50 border-b transition-all duration-300 ${
//           scrolled
//             ? 'border-[var(--credspy-border)] bg-[var(--credspy-bg)]/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.25)]'
//             : 'border-[var(--credspy-border)] bg-[var(--credspy-bg)]/80 backdrop-blur-lg'
//         }`}
//       >
//         <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:py-3.5">
//           <Link to="/" className="flex items-center gap-3 shrink-0 group">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 text-lg font-bold text-[#0a0e17] shadow-lg shadow-amber-500/30 transition group-hover:shadow-amber-500/40">
//               <IconCreditCard className="h-6 w-6 text-[#0a0e17]" />
//             </div>
//             <span className="text-xl font-extrabold tracking-tight gradient-text sm:text-2xl">CredSpy</span>
//           </Link>

//           <nav className="hidden lg:flex items-center gap-1">
//             {nav.map(({ to, label }) => (
//               <Link
//                 key={to}
//                 to={to}
//                 className={`relative rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
//                   isActive(to)
//                     ? 'text-amber-400 bg-amber-500/10'
//                     : 'text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white'
//                 }`}
//               >
//                 {label}
//                 {isActive(to) && (
//                   <span className="absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-amber-500" />
//                 )}
//               </Link>
//             ))}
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









// import { useState, useEffect } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { IconCreditCard } from '../../components/HeroIcons';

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
//       {/* ================= TOP TRUST BAR ================= */}
//       <div className="hidden lg:block border-b border-[var(--credspy-border)] bg-gradient-to-r from-[var(--credspy-bg-elevated)] to-[var(--credspy-surface)] backdrop-blur-lg relative overflow-hidden">
//         {/* Floating micro particles */}
//         <div className="absolute inset-0 pointer-events-none">
//           {Array.from({ length: 8 }).map((_, i) => (
//             <div key={i} className="absolute w-1.5 h-1.5 bg-white/20 rounded-full animate-[float_4s_ease-in-out_infinite]"
//                  style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 3}s` }} />
//           ))}
//         </div>
//         <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 text-xs sm:px-6 relative z-10">
//           <div className="flex items-center gap-8 text-[var(--credspy-muted)]">
//             <span className="flex items-center gap-2">
//               <span className="flex h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/30 animate-ping" />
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
//           <div className="flex items-center gap-6 relative z-10">
//             <Link to="/contact" className="text-[var(--credspy-muted)] hover:text-amber-400 transition-colors">Help & Support</Link>
//             <Link to="/about" className="text-[var(--credspy-muted)] hover:text-amber-400 transition-colors">About Us</Link>
//           </div>
//         </div>
//       </div>

//       {/* ================= MAIN NAV ================= */}
//       <header className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled ? 'border-[var(--credspy-border)] bg-[var(--credspy-bg)]/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.25)]' : 'border-[var(--credspy-border)] bg-[var(--credspy-bg)]/80 backdrop-blur-lg'}`}>
//         <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:py-3.5 relative z-10">
//           {/* Logo */}
//           <Link to="/" className="flex items-center gap-3 shrink-0 group relative">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 text-lg font-bold text-[#0a0e17] shadow-lg shadow-amber-500/30 transition group-hover:shadow-amber-500/50 animate-pulse">
//               <IconCreditCard className="h-6 w-6 text-[#0a0e17]" />
//             </div>
//             <span className="text-xl font-extrabold tracking-tight gradient-text sm:text-2xl">CredSpy</span>
//           </Link>

//           {/* Nav Links */}
//           <nav className="hidden lg:flex items-center gap-1">
//             {nav.map(({ to, label }) => (
//               <Link
//                 key={to}
//                 to={to}
//                 className={`relative rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
//                   isActive(to)
//                     ? 'text-amber-400 bg-amber-500/10 before:absolute before:bottom-0 before:left-0 before:h-0.5 before:w-full before:bg-gradient-to-r from-amber-400 via-orange-400 to-sky-400 before:animate-[gradientMove_3s_linear_infinite]'
//                     : 'text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white'
//                 }`}
//               >
//                 {label}
//               </Link>
//             ))}
//           </nav>

//           {/* Right actions */}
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
//               Admin
//             </Link>

//             {/* Mobile menu */}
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

//         {/* Glow particles behind nav */}
//         <div className="absolute inset-0 pointer-events-none">
//           <div className="absolute -top-4 left-1/3 w-2 h-2 rounded-full bg-amber-400/20 animate-ping" />
//           <div className="absolute top-10 right-1/4 w-1.5 h-1.5 rounded-full bg-sky-400/20 animate-pulse" />
//         </div>
//       </header>
//     </>
//   );
// }




import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { IconCreditCard } from '../../components/HeroIcons';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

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

  return (
    <>
      {/* ================= MAIN HEADER ================= */}
      <header className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled ? 'border-[var(--credspy-border)] bg-[var(--credspy-bg)]/90 backdrop-blur-xl shadow-lg' : 'border-[var(--credspy-border)] bg-[var(--credspy-bg)]/80 backdrop-blur-lg'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:py-3.5">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 text-lg font-bold text-[#0a0e17] shadow-lg shadow-amber-500/30 transition group-hover:shadow-amber-500/50">
              <IconCreditCard className="h-6 w-6 text-[#0a0e17]" />
            </div>
            <span className="text-xl font-extrabold tracking-tight gradient-text sm:text-2xl">CredSpy</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-2">
            {nav.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`relative rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${isActive(to) ? 'text-amber-400 bg-amber-500/10' : 'text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white'}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Desktop search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden sm:flex items-center gap-2 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-card)]/80 px-4 py-2.5 text-sm text-[var(--credspy-muted)] hover:border-amber-500/40 hover:text-white transition-all"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              Search cards...
            </button>

            <Link
              to="/admin"
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-amber-500/50 bg-amber-500/15 px-4 py-2.5 text-sm font-semibold text-amber-400 transition hover:bg-amber-500/25 hover:border-amber-500/70"
            >
              Admin
            </Link>

            {/* Mobile menu */}
            <button
              type="button"
              className="lg:hidden flex h-11 w-11 items-center justify-center rounded-xl text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white transition"
              onClick={() => setOpen(true)}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </div>
      </header>

      {/* ================= SEARCH OVERLAY ================= */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-[var(--credspy-bg)]/95 backdrop-blur-xl flex flex-col items-center justify-start pt-[20vh] px-4">
          <form onSubmit={handleSearch} className="w-full max-w-2xl">
            <div className="relative flex items-center rounded-2xl border-2 border-[var(--credspy-border)] bg-[var(--credspy-card)] focus-within:border-amber-500 transition-colors">
              <svg className="ml-5 h-5 w-5 text-[var(--credspy-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search credit cards by name, bank, rewards..."
                className="flex-1 bg-transparent px-4 py-4 text-lg text-white placeholder:text-[var(--credspy-muted)] focus:outline-none"
                autoFocus
              />
              <button type="submit" className="mr-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-[#0a0e17] hover:bg-amber-400 transition">
                Search
              </button>
            </div>
          </form>
          <button onClick={() => { setSearchOpen(false); setSearchQuery(''); }} className="mt-6 text-sm text-[var(--credspy-muted)] hover:text-white">
            Close
          </button>
        </div>
      )}

      {/* ================= MOBILE MENU ================= */}
      {open && (
        <div className="fixed inset-0 z-40 bg-[var(--credspy-bg)]/95 backdrop-blur-xl flex flex-col">
          <div className="flex items-center justify-between px-4 py-4 border-b border-[var(--credspy-border)]">
            <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-lg font-bold text-[#0a0e17]"><IconCreditCard className="h-5 w-5 text-[#0a0e17]" /></div>
              <span className="text-xl font-bold gradient-text">CredSpy</span>
            </Link>
            <button onClick={() => setOpen(false)} className="h-10 w-10 flex items-center justify-center rounded-xl text-[var(--credspy-muted)] hover:bg-[var(--credspy-card)] hover:text-white">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {nav.map(({ to, label }) => (
              <Link key={to} to={to} onClick={() => setOpen(false)} className={`block px-4 py-3.5 rounded-xl font-semibold text-[var(--credspy-text)] hover:bg-[var(--credspy-card)] ${isActive(to) ? 'bg-amber-500/15 text-amber-400' : ''}`}>
                {label}
              </Link>
            ))}
            <button onClick={() => { setOpen(false); setSearchOpen(true); }} className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left text-[var(--credspy-text)] hover:bg-[var(--credspy-card)]">
              <svg className="h-5 w-5 text-[var(--credspy-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              Search cards
            </button>
            <Link to="/admin" onClick={() => setOpen(false)} className="mt-4 flex items-center gap-2 rounded-xl border border-amber-500/50 bg-amber-500/15 px-4 py-3.5 text-amber-400 font-semibold">
              Admin Panel
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}