// import { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { getBanks, getCards } from '../api';
// import AdSlot from '../components/AdSlot';
// import { proxiedImage } from '../utils/proxyImage';

// export default function Banks() {
//   const [banks, setBanks] = useState([]);
//   const [cardCounts, setCardCounts] = useState({});
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     getBanks()
//       .then((r) => setBanks(r.data || []))
//       .finally(() => setLoading(false));
//   }, []);

//   useEffect(() => {
//     getCards().then((r) => {
//       const data = r.data;
//       const list = Array.isArray(data) ? data : (data?.cards || []);
//       const counts = {};
//       list.forEach((c) => {
//         if (c.bank) counts[c.bank] = (counts[c.bank] || 0) + 1;
//       });
//       setCardCounts(counts);
//     }).catch(() => {});
//   }, []);

//   return (
//     <div className="overflow-hidden">
//       <section className="page-hero relative py-20 lg:py-28 overflow-hidden">
//         <div className="absolute inset-0 bg-mesh opacity-60" />
//         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--credspy-bg)]" />
//         <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <nav className="flex items-center gap-2 text-sm text-[var(--credspy-muted)] mb-8">
//             <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
//             <span className="text-[var(--credspy-muted)]/50">/</span>
//             <span className="text-amber-400/90 font-medium">Banks</span>
//           </nav>
//           <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl animate-fade-in">Banks & Issuers</h1>
//           <p className="mt-5 max-w-2xl text-lg text-[var(--credspy-muted)] leading-relaxed">Explore credit cards by bank. Compare offers from top issuers.</p>
//         </div>
//       </section>
//     <div className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-10 sm:px-6 lg:px-8">
//       <div className="min-w-0 flex-1">
//         {loading ? (
//           <div className="mt-12 flex justify-center py-12">
//             <div className="relative">
//               <div className="h-14 w-14 rounded-full border-2 border-amber-500/20" />
//               <div className="absolute inset-0 h-14 w-14 rounded-full border-2 border-transparent border-t-amber-500 animate-spin" />
//             </div>
//           </div>
//         ) : (
//           <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {banks.map((bank, i) => (
//               <Link
//                 key={bank._id}
//                 to={`/cards?bank=${encodeURIComponent(bank.name)}`}
//                 className="card-glass card-premium-hover flex items-center gap-5 rounded-2xl p-6 border border-[var(--credspy-border)] animate-scale-in"
//                 style={{ animationDelay: `${Math.min(i * 50, 300)}ms` }}
//               >
//                 {bank.logo && (
//                   <img src={proxiedImage(bank.logo)} alt="" className="h-14 w-14 rounded-xl object-contain bg-[var(--credspy-surface)]" />
//                 )}
//                 <div className="min-w-0 flex-1">
//                   <h2 className="font-semibold text-white">{bank.name}</h2>
//                   <p className="text-sm text-[var(--credspy-muted)]">{cardCounts[bank.name] || 0} cards</p>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         )}
//       </div>
//       <aside className="hidden w-72 shrink-0 lg:block">
//         <div className="sticky top-28 card-glass rounded-2xl p-4 border border-[var(--credspy-border)]">
//           <AdSlot slot="sidebar" />
//         </div>
//       </aside>
//     </div>
//     </div>
//   );
// }






import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { getBanks, getCards } from "../api";
import { proxiedImage } from "../utils/proxyImage";

export default function Banks() {
  const [banks, setBanks] = useState([]);
  const [cardCounts, setCardCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getBanks()
      .then((r) => setBanks(r.data || []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    getCards()
      .then((r) => {
        const data = r.data;
        const list = Array.isArray(data) ? data : data?.cards || [];
        const counts = {};
        list.forEach((c) => {
          if (c.bank) counts[c.bank] = (counts[c.bank] || 0) + 1;
        });
        setCardCounts(counts);
      })
      .catch(() => {});
  }, []);

  const filteredBanks = useMemo(() => {
    return banks.filter((bank) =>
      bank.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [banks, search]);

  return (
    <div className="min-h-screen bg-[var(--credspy-bg)] text-white overflow-hidden">

      {/* HERO */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-purple-500/10" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <nav className="flex justify-center items-center gap-2 text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:text-amber-400 transition">
              Home
            </Link>
            <span>/</span>
            <span className="text-amber-400 font-medium">Banks</span>
          </nav>

          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight">
            Explore Banks & Issuers
          </h1>

          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
            Discover credit cards offered by top banks. Compare offers and find the best one for you.
          </p>

          {/* SEARCH */}
          <div className="mt-10 max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search bank..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl bg-white/5 border border-white/10 px-5 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-amber-500 transition"
            />
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 pb-20">

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-14 w-14 border-2 border-amber-500/30 border-t-amber-500 rounded-full animate-spin" />
          </div>
        ) : filteredBanks.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            No banks found.
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredBanks.map((bank, i) => (
              <Link
                key={bank._id}
                to={`/cards?bank=${encodeURIComponent(bank.name)}`}
                className="group relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 hover:border-amber-500/50 hover:-translate-y-1 transition-all duration-300"
                style={{ animationDelay: `${Math.min(i * 50, 300)}ms` }}
              >
                <div className="flex items-center gap-5">

                  {bank.logo && (
                    <div className="h-16 w-16 flex items-center justify-center rounded-2xl bg-white/10 border border-white/10 overflow-hidden">
                      <img
                        src={proxiedImage(bank.logo)}
                        alt={bank.name}
                        className="h-full w-full object-contain p-2"
                      />
                    </div>
                  )}

                  <div className="flex-1">
                    <h2 className="font-semibold text-lg group-hover:text-amber-400 transition">
                      {bank.name}
                    </h2>
                    <p className="text-sm text-gray-400 mt-1">
                      {cardCounts[bank.name] || 0} Cards Available
                    </p>
                  </div>

                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-amber-500/0 to-amber-500/0 group-hover:from-amber-500/10 group-hover:to-purple-500/10 transition pointer-events-none" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}