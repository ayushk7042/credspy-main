


// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { getCards } from "../api";
// import { proxiedImage } from "../utils/proxyImage";

// const FIELDS = ["fees", "interestRate", "rewards", "benefits", "offers"];

// export default function Compare() {
//   const [cards, setCards] = useState([]);
//   const [selected, setSelected] = useState([null, null, null]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//     getCards()
//       .then((r) => {
//         const data = r.data;
//         setCards(Array.isArray(data) ? data : (data?.cards || []));
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const toggleSelect = (card, slot) => {
//     setSelected((prev) => {
//       const next = [...prev];
//       next[slot] = next[slot]?._id === card._id ? null : card;
//       return next;
//     });
//   };

//   return (
//     <div className="overflow-hidden">

//       {/* HERO */}
//       <section className="page-hero relative py-20 lg:py-28 overflow-hidden">
//         <div className="absolute inset-0 bg-mesh opacity-60" />
//         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--credspy-bg)]" />
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <nav className="flex items-center gap-2 text-sm text-[var(--credspy-muted)] mb-8">
//             <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
//             <span className="text-[var(--credspy-muted)]/50">/</span>
//             <span className="text-amber-400/90 font-medium">Compare</span>
//           </nav>
//           <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white animate-fade-in">
//             Compare Credit Cards
//           </h1>
//           <p className="mt-5 max-w-2xl text-lg text-[var(--credspy-muted)] leading-relaxed">
//             Select up to <span className="text-amber-400 font-semibold">3 cards</span> and compare features side by side.
//           </p>
//         </div>
//       </section>

//       <div className="max-w-7xl mx-auto px-4 pb-16">

//         {loading ? (
//           <div className="flex flex-col items-center justify-center py-24">
//             <div className="relative">
//               <div className="h-14 w-14 rounded-full border-2 border-amber-500/20" />
//               <div className="absolute inset-0 h-14 w-14 rounded-full border-2 border-transparent border-t-amber-500 animate-spin" />
//             </div>
//             <p className="mt-4 text-sm text-[var(--credspy-muted)]">Loading cards...</p>
//           </div>
//         ) : (
//           <>
//             {/* SELECT SLOTS */}
//             <div className="grid md:grid-cols-3 gap-6">
//               {selected.map((card, slot) => (
//                 <div
//                   key={slot}
//                   className="card-glass border border-[var(--credspy-border)] rounded-3xl p-6"
//                 >
//                   <h3 className="text-gray-400 text-sm mb-4">
//                     Card {slot + 1}
//                   </h3>

//                   {card ? (
//                     <div className="space-y-4">
//                       <div className="relative rounded-2xl overflow-hidden border border-white/10">
//                         <div className="aspect-[1.6/1]">
//                           <img
//                             src={proxiedImage(card.image)}
//                             alt=""
//                             className="w-full h-full object-cover"
//                           />
//                         </div>
//                       </div>

//                       <div>
//                         <p className="text-white font-semibold">
//                           {card.title}
//                         </p>
//                         <p className="text-gray-400 text-sm">
//                           {card.bank}
//                         </p>
//                       </div>

//                       <button
//                         onClick={() => toggleSelect(card, slot)}
//                         className="text-sm text-amber-400 hover:underline"
//                       >
//                         Change Card
//                       </button>
//                     </div>
//                   ) : (
//                     <div className="space-y-3 max-h-60 overflow-y-auto">
//                       {cards
//                         .filter(
//                           (c) =>
//                             !selected.find((s) => s?._id === c._id)
//                         )
//                         .map((c) => (
//                           <button
//                             key={c._id}
//                             onClick={() => toggleSelect(c, slot)}
//                             className="block w-full text-left bg-white/5 border border-white/10 hover:border-amber-500/50 rounded-xl px-4 py-2 text-sm text-white transition"
//                           >
//                             {c.title}
//                           </button>
//                         ))}
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>

//             {/* COMPARISON TABLE */}
//             {selected.filter(Boolean).length >= 2 && (
//               <div className="mt-14 overflow-x-auto rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
//                 <table className="min-w-[900px] w-full text-sm">
//                   <thead className="bg-white/5 sticky top-0">
//                     <tr>
//                       <th className="p-6 text-left text-gray-400 font-semibold">
//                         Feature
//                       </th>
//                       {selected.map(
//                         (c, i) =>
//                           c && (
//                             <th
//                               key={i}
//                               className="p-6 text-left text-white font-semibold"
//                             >
//                               {c.title}
//                             </th>
//                           )
//                       )}
//                     </tr>
//                   </thead>

//                   <tbody>
//                     {FIELDS.map((field) => (
//                       <tr
//                         key={field}
//                         className="border-t border-white/10"
//                       >
//                         <td className="p-6 text-gray-400 capitalize">
//                           {field.replace(/([A-Z])/g, " $1")}
//                         </td>
//                         {selected.map(
//                           (c, i) =>
//                             c && (
//                               <td
//                                 key={i}
//                                 className="p-6 text-gray-200"
//                               >
//                                 {formatValue(c[field])}
//                               </td>
//                             )
//                         )}
//                       </tr>
//                     ))}

//                     {/* APPLY ROW */}
//                     <tr className="border-t border-white/10">
//                       <td className="p-6 text-gray-400 font-semibold">
//                         Apply
//                       </td>
//                       {selected.map(
//                         (c, i) =>
//                           c && (
//                             <td key={i} className="p-6">
//                               <Link
//                                 to={`/cards/${c.slug || c._id}`}
//                                 className="inline-block bg-amber-500 hover:bg-amber-400 text-black px-5 py-2 rounded-xl font-semibold transition"
//                               >
//                                 View & Apply
//                               </Link>
//                             </td>
//                           )
//                       )}
//                     </tr>
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// function formatValue(val) {
//   if (!val) return "—";
//   if (Array.isArray(val)) return val.length ? val.join(" · ") : "—";
//   return String(val);
// }




import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { getCards } from "../api";
import { proxiedImage } from "../utils/proxyImage";

const EXCLUDED_FIELDS = [
  "_id",
  "__v",
  "image",
  "slug",
  "createdAt",
  "updatedAt",
];

export default function Compare() {
  const [cards, setCards] = useState([]);
  const [selected, setSelected] = useState([null, null, null]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    getCards()
      .then((r) => {
        const data = r.data;
        setCards(Array.isArray(data) ? data : data?.cards || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleSelect = (card, slot) => {
    setSelected((prev) => {
      const next = [...prev];
      next[slot] = next[slot]?._id === card._id ? null : card;
      return next;
    });
  };

  const selectedCount = selected.filter(Boolean).length;

  const allFields = useMemo(() => {
    const first = selected.find(Boolean);
    if (!first) return [];
    return Object.keys(first).filter(
      (key) => !EXCLUDED_FIELDS.includes(key)
    );
  }, [selected]);

  return (
    <div className="overflow-hidden bg-[var(--credspy-bg)] text-white">

      {/* HERO */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-purple-500/10" />
        <div className="relative max-w-7xl mx-auto px-6">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <Link to="/" className="hover:text-amber-400 transition">
              Home
            </Link>
            <span>/</span>
            <span className="text-amber-400 font-medium">Compare</span>
          </nav>

          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight">
            Premium Card Comparison
          </h1>

          <p className="mt-6 text-lg text-gray-400 max-w-2xl">
            Select up to <span className="text-amber-400 font-semibold">3 cards</span> and compare all features instantly in a clean, side-by-side view.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-20">

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="h-14 w-14 border-2 border-amber-500/30 border-t-amber-500 rounded-full animate-spin" />
            <p className="mt-4 text-gray-400">Loading cards...</p>
          </div>
        ) : (
          <>
            {/* SELECT CARDS */}
            <div className="grid lg:grid-cols-3 gap-8">
              {selected.map((card, slot) => (
                <div
                  key={slot}
                  className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 hover:border-amber-500/40 transition"
                >
                  <div className="flex justify-between items-center mb-5">
                    <h3 className="text-sm text-gray-400">
                      Card Slot {slot + 1}
                    </h3>
                    {card && (
                      <button
                        onClick={() => toggleSelect(card, slot)}
                        className="text-xs text-red-400 hover:text-red-300"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  {card ? (
                    <div className="space-y-4">
                      <div className="rounded-2xl overflow-hidden border border-white/10">
                        <img
                          src={proxiedImage(card.image)}
                          alt=""
                          className="w-full h-40 object-cover"
                        />
                      </div>

                      <div>
                        <p className="font-semibold text-lg">
                          {card.title}
                        </p>
                        <p className="text-gray-400 text-sm">
                          {card.bank}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {cards
                        .filter((c) => !selected.find((s) => s?._id === c._id))
                        .map((c) => (
                          <button
                            key={c._id}
                            onClick={() => toggleSelect(c, slot)}
                            className="flex items-center gap-3 w-full bg-white/5 hover:bg-amber-500/10 border border-white/10 hover:border-amber-500/50 rounded-xl px-3 py-2 text-sm transition"
                          >
                            <img
                              src={proxiedImage(c.image)}
                              alt=""
                              className="w-10 h-6 object-cover rounded"
                            />
                            {c.title}


                          </button>
                        ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* COMPARISON TABLE */}
            {selectedCount >= 2 && (
              <div className="mt-16 overflow-x-auto rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <table className="min-w-[1000px] w-full text-sm">
                  <thead className="sticky top-0 bg-black/40 backdrop-blur-xl">
                    <tr>
                      <th className="p-6 text-left text-gray-400 font-semibold sticky left-0 bg-black/40">
                        Feature
                      </th>
                      {selected.map(
                        (c, i) =>
                          c && (
                            <th key={i} className="p-6 text-white font-semibold">
                              {c.title}
                            </th>
                          )
                      )}
                    </tr>
                  </thead>

                  <tbody>
                    {allFields.map((field) => (
                      <tr
                        key={field}
                        className="border-t border-white/10 hover:bg-white/5 transition"
                      >
                        <td className="p-6 text-gray-400 capitalize sticky left-0 bg-black/40">
                          {formatLabel(field)}
                        </td>

                        {selected.map(
                          (c, i) =>
                            c && (
                              <td key={i} className="p-6 text-gray-200">
                                {formatValue(c[field])}
                              </td>
                            )
                        )}
                      </tr>
                    ))}

                    {/* APPLY ROW */}
                    <tr className="border-t border-white/10">
                      <td className="p-6 text-gray-400 font-semibold sticky left-0 bg-black/40">
                        Apply
                      </td>
                      {selected.map(
                        (c, i) =>
                          c && (
                            <td key={i} className="p-6">
                              <Link
                                to={`/cards/${c.slug || c._id}`}
                                className="inline-flex items-center justify-center bg-gradient-to-r from-amber-500 to-yellow-400 hover:opacity-90 text-black px-6 py-2 rounded-xl font-semibold shadow-lg shadow-amber-500/20 transition"
                              >
                                View & Apply
                              </Link>
                            </td>
                          )
                      )}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function formatValue(val) {
  if (!val) return "—";

  if (Array.isArray(val)) {
    return val.length
      ? val.map((v, i) => <div key={i}>• {v}</div>)
      : "—";
  }

  if (typeof val === "boolean") {
    return val ? "✅ Yes" : "❌ No";
  }

  return String(val);
}

function formatLabel(label) {
  return label
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase());
}