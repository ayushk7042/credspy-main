import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getCards, getCategories, getBanks } from '../api';
import { proxiedImage } from '../utils/proxyImage';
import AdSlot from '../components/AdSlot';
import SkeletonCard from '../components/SkeletonCard';
import SkeletonLoader from '../components/SkeletonLoader';

export default function Cards() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || '';
  const bank = searchParams.get('bank') || '';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || 'newest';

  const [cards, setCards] = useState([]);
  const [categories, setCategories] = useState([]);
  const [banks, setBanks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [localSearch, setLocalSearch] = useState(search);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    const params = {};
    if (category) params.category = category;
    if (bank) params.bank = bank;
    if (search) params.search = search;
    if (sort) params.sort = sort;
    getCards(params)
      .then((r) => setCards(r.data || []))
      .finally(() => setLoading(false));
  }, [category, bank, search, sort]);

  useEffect(() => {
    getCategories().then((r) => setCategories(r.data || []));
    getBanks().then((r) => setBanks(r.data || []));
  }, []);

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateFilter('search', localSearch.trim() || null);
  };

  // return (
  //   <div className="overflow-hidden">
  //     {/* Page hero */}
  //     <section className="page-hero relative py-20 lg:py-28 overflow-hidden">
  //       <div className="absolute inset-0 bg-mesh opacity-60" />
  //       <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--credspy-bg)]" />
  //       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
  //         <nav className="flex items-center gap-2 text-sm text-[var(--credspy-muted)] mb-8">
  //           <Link to="/" className="hover:text-amber-400 transition-colors duration-200">Home</Link>
  //           <span className="text-[var(--credspy-muted)]/50">/</span>
  //           <span className="text-amber-400/90 font-medium">Credit Cards</span>
  //         </nav>
  //         <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl animate-fade-in">Credit Cards</h1>
  //         <p className="mt-5 max-w-2xl text-lg text-[var(--credspy-muted)] leading-relaxed">Compare and choose the best card for you. Filter by category, bank, and more.</p>
  //       </div>
  //     </section>

  //     <div className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-10 sm:px-6 lg:px-8">
  //       <div className="min-w-0 flex-1">
  //         {/* Search & filters - glass premium */}
  //         <div className="card-glass rounded-2xl p-6 mb-8 border border-[var(--credspy-border)]">
  //           <form onSubmit={handleSearch} className="flex flex-wrap gap-4">
  //             <div className="flex-1 min-w-[200px]">
  //               <input
  //                 type="text"
  //                 value={localSearch}
  //                 onChange={(e) => setLocalSearch(e.target.value)}
  //                 placeholder="Search cards by name, bank, rewards..."
  //                 className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white placeholder:text-[var(--credspy-muted)] focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
  //               />
  //             </div>
  //             <button type="submit" className="btn-primary py-3 px-6">Search</button>
  //           </form>
  //           <div className="mt-4 flex flex-wrap gap-3">
  //             <select
  //               value={category}
  //               onChange={(e) => updateFilter('category', e.target.value)}
  //               className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2.5 text-white focus:border-amber-500 focus:outline-none text-sm"
  //             >
  //               <option value="">All categories</option>
  //               {categories.map((c) => (
  //                 <option key={c._id} value={c._id}>{c.name}</option>
  //               ))}
  //             </select>
  //             <select
  //               value={bank}
  //               onChange={(e) => updateFilter('bank', e.target.value)}
  //               className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2.5 text-white focus:border-amber-500 focus:outline-none text-sm"
  //             >
  //               <option value="">All banks</option>
  //               {banks.map((b) => (
  //                 <option key={b._id} value={b.name}>{b.name}</option>
  //               ))}
  //             </select>
  //             <select
  //               value={sort}
  //               onChange={(e) => updateFilter('sort', e.target.value)}
  //               className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2.5 text-white focus:border-amber-500 focus:outline-none text-sm"
  //             >
  //               <option value="newest">Newest first</option>
  //               <option value="title">A–Z</option>
  //             </select>
  //           </div>
  //         </div>

  //         {loading ? (
  //           <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
  //             {[...Array(6)].map((_, i) => <SkeletonCard key={i} type="card" />)}
  //           </div>
  //         ) : cards.length === 0 ? (
  //           <div className="card-glass rounded-2xl py-24 text-center border border-[var(--credspy-border)]">
  //             <div className="mx-auto h-16 w-16 rounded-full bg-[var(--credspy-surface)] flex items-center justify-center mb-6">
  //               <svg className="h-8 w-8 text-[var(--credspy-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
  //             </div>
  //             <p className="text-[var(--credspy-muted)] text-lg">No cards found. Try adjusting your filters.</p>
  //             <button type="button" onClick={() => setSearchParams({})} className="mt-6 btn-outline">Clear filters</button>
  //           </div>
  //         ) : (
  //           <>
  //             <p className="text-sm text-[var(--credspy-muted)] mb-6">{cards.length} card{cards.length !== 1 ? 's' : ''} found</p>
  //             <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
  //               {cards.map((card, i) => (
  //                 <Link
  //                   key={card._id}
  //                   to={`/cards/${card.slug || card._id}`}
  //                   className="card-glass card-premium-hover group relative overflow-hidden rounded-2xl p-0 border border-[var(--credspy-border)] animate-scale-in"
  //                   style={{ animationDelay: `${Math.min(i * 50, 400)}ms` }}
  //                 >
  //                   {card.isFeatured && (
  //                     <span className="absolute right-4 top-4 z-10 badge shadow-lg">Featured</span>
  //                   )}
  //                   {card.image ? (
  //                     <div className="aspect-[2/1] overflow-hidden bg-[var(--credspy-surface)] relative">
  //                       <img src={proxiedImage(card.image)} alt={card.title} loading="lazy" className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110" />
  //                       <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
  //                     </div>
  //                   ) : (
  //                     <div className="aspect-[2/1] bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-transparent flex items-center justify-center">
  //                       <svg className="h-16 w-16 text-amber-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
  //                     </div>
  //                   )}
  //                   <div className="p-6 bg-gradient-to-b from-transparent to-[var(--credspy-card)]/50">
  //                     <h2 className="font-semibold text-lg text-white transition group-hover:text-amber-400">{card.title}</h2>
  //                     {card.bank && <p className="mt-1 text-sm text-[var(--credspy-muted)]">{card.bank}</p>}
  //                     {card.fees && <p className="mt-2 text-sm font-medium text-amber-400/90">Fees: {card.fees}</p>}
  //                     <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-amber-400">
  //                       View details
  //                       <svg className="h-4 w-4 transition group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
  //                     </span>
  //                   </div>
  //                 </Link>
  //               ))}
  //             </div>
  //           </>
  //         )}
  //       </div>
  //       <aside className="hidden w-80 shrink-0 lg:block">
  //         <div className="sticky top-28 space-y-6">
  //           <div className="card-glass rounded-2xl p-4 border border-[var(--credspy-border)]">
  //             <AdSlot slot="sidebar" />
  //           </div>
  //         </div>
  //       </aside>
  //     </div>
  //   </div>
  // );


return (
  <div className="relative overflow-hidden">

    {/* ===== PREMIUM BACKGROUND ===== */}
    <div className="absolute inset-0 bg-[var(--credspy-bg)]" />
    <div className="absolute inset-0 opacity-40 animate-gradient bg-[linear-gradient(120deg,#f59e0b22,#0ea5e922,#9333ea22,#f59e0b22)] bg-[length:300%_300%]" />

    {/* ================= HERO ================= */}
    <section className="relative py-24 border-b border-[var(--credspy-border)]">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <h1 className="text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
          Discover Premium
          <span className="block bg-gradient-to-r from-amber-400 via-orange-400 to-sky-400 bg-clip-text text-transparent">
            Credit Cards
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-[var(--credspy-muted)]">
          Compare India’s top cards with real benefits, transparent fees and smart insights.
        </p>

      </div>
    </section>


    {/* ================= MAIN CONTENT ================= */}
    <div className="relative mx-auto max-w-7xl px-6 py-16">

      {/* ===== PREMIUM FILTER BAR ===== */}
      <div className="rounded-3xl p-8 mb-12 backdrop-blur-2xl 
                      bg-white/5 border border-white/10
                      shadow-[0_0_60px_rgba(251,191,36,0.15)]">

        <form onSubmit={handleSearch} className="flex flex-wrap gap-4">
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search by card name, bank, rewards..."
            className="flex-1 min-w-[220px] rounded-xl 
                       bg-black/30 border border-white/10
                       px-5 py-3 text-white placeholder:text-gray-400
                       focus:outline-none focus:ring-2 focus:ring-amber-500/40"
          />
          <button className="px-8 py-3 rounded-xl font-semibold
                             bg-gradient-to-r from-amber-400 to-orange-500
                             text-black shadow-xl hover:scale-105 transition">
            Search
          </button>
        </form>

        <div className="flex flex-wrap gap-4 mt-6">
          <select
            value={category}
            onChange={(e) => updateFilter('category', e.target.value)}
            className="premium-select"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>

          <select
            value={bank}
            onChange={(e) => updateFilter('bank', e.target.value)}
            className="premium-select"
          >
            <option value="">All Banks</option>
            {banks.map((b) => (
              <option key={b._id} value={b.name}>{b.name}</option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => updateFilter('sort', e.target.value)}
            className="premium-select"
          >
            <option value="newest">Newest</option>
            <option value="title">A–Z</option>
          </select>
        </div>

      </div>


      {/* ===== RESULTS ===== */}
      {loading ? (
       // <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">

       <div className="grid gap-8 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : cards.length === 0 ? (
        <div className="rounded-3xl p-20 text-center
                        bg-white/5 border border-white/10 backdrop-blur-xl">
          <p className="text-xl text-gray-400">
            No cards found. Try adjusting your filters.
          </p>
        </div>
      ) : (
        <>
          <p className="mb-10 text-sm text-gray-400">
            {cards.length} premium card{cards.length !== 1 && "s"} available
          </p>

          {/* <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3"> */}

          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {cards.map((card, i) => (
              <Link
                key={card._id}
                to={`/cards/${card.slug || card._id}`}
                className="group relative rounded-3xl overflow-hidden
                           bg-gradient-to-br from-white/5 to-white/0
                           border border-white/10
                           backdrop-blur-xl p-8
                           shadow-lg hover:shadow-amber-500/20
                           transition duration-500 hover:-translate-y-2"
              >

                {/* TOP GLOW BORDER */}
                <div className="absolute top-0 left-0 w-full h-1 
                                bg-gradient-to-r from-amber-400 via-orange-400 to-sky-400" />



{card.image && (
  <div className="aspect-[16/9] overflow-hidden rounded-2xl mb-6 bg-black/20">
    <img
      src={proxiedImage(card.image)}
      alt={card.title}
      loading="lazy"
      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
    />
  </div>
)}





                <h2 className="text-xl font-semibold text-white 
                               group-hover:text-amber-400 transition">
                  {card.title}
                </h2>

                {card.bank && (
                  <p className="mt-2 text-sm text-gray-400">
                    {card.bank}
                  </p>
                )}

                {/* BENEFIT STATS */}
                <div className="mt-6 grid grid-cols-2 gap-4 text-sm">

                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <div className="text-white font-bold">
                      {card.fees || "N/A"}
                    </div>
                    <div className="text-gray-400 text-xs">
                      Annual Fee
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <div className="text-white font-bold">
                      {card.rewards || "—"}
                    </div>
                    <div className="text-gray-400 text-xs">
                      Rewards
                    </div>
                  </div>

                </div>

                <div className="mt-6 text-amber-400 font-medium text-sm flex items-center gap-1">
                  View Details →
                </div>

              </Link>
            ))}
          </div>
        </>
      )}

    </div>
  </div>
);


}
