// // pages/admin/AdminGreatCards.jsx - NEW FILE BANAO
// import { useState, useEffect } from 'react';
// import { updateGreatCards, getGreatCardsData } from '../../api';

// export default function AdminGreatCards() {
//   const [loading, setLoading] = useState(false);
//   const [updating, setUpdating] = useState(false);
//   const [stats, setStats] = useState({ cards: 0, banks: 0, lastUpdated: '' });
//   const [greatCards, setGreatCards] = useState([]);

//   const loadGreatCards = async () => {
//     try {
//       setLoading(true);
//       const res = await getGreatCardsData();
//       setGreatCards(res.data.cards || []);
//       setStats({
//         cards: res.data.cards?.length || 0,
//         banks: 0,
//         lastUpdated: new Date().toLocaleString()
//       });
//     } catch (err) {
//       alert('Error loading Great.Cards data');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleUpdateAll = async () => {
//     if (!confirm('🔄 Update ALL Great.Cards APIs?\n50+ Cards + Banks will be updated!')) return;
    
//     setUpdating(true);
//     try {
//       const res = await updateGreatCards();
//       alert(`✅ SUCCESS!\n${res.data.message}\nBanks: ${res.data.stats?.banks}\nCards: ${res.data.stats?.cards}`);
      
//       // Auto reload after update
//       setTimeout(() => {
//         loadGreatCards();
//       }, 2000);
//     } catch (err) {
//       alert('❌ Error: ' + (err.response?.data?.error || err.message));
//     } finally {
//       setUpdating(false);
//     }
//   };

//   useEffect(() => {
//     loadGreatCards();
//   }, []);

//   return (
//     <div className="space-y-6">
//       {/* 🔥 HEADER + UPDATE BUTTON */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Great.Cards API</h1>
//           <p className="mt-1 text-sm text-[var(--credspy-muted)]">
//             Auto-sync 50+ credit cards + banks from Great.Cards API
//           </p>
//         </div>
//         <button 
//           onClick={handleUpdateAll}
//           disabled={updating || loading}
//           className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 px-8 py-3 text-sm font-bold text-white hover:from-emerald-600 hover:to-green-700 transition-all shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           {updating ? (
//             <>
//               <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//               Updating...
//             </>
//           ) : (
//             <>
//               <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
//               </svg>
//               UPDATE ALL APIs (6 APIs)
//             </>
//           )}
//         </button>
//       </div>

//       {/* 🔥 STATS CARDS */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="card-glass p-6 rounded-2xl border border-[var(--credspy-border)]">
//           <div className="text-3xl font-bold text-emerald-400">{stats.cards}</div>
//           <div className="text-sm text-[var(--credspy-muted)] mt-1">Great.Cards Updated</div>
//         </div>
//         <div className="card-glass p-6 rounded-2xl border border-[var(--credspy-border)]">
//           <div className="text-3xl font-bold text-blue-400">{stats.banks}</div>
//           <div className="text-sm text-[var(--credspy-muted)] mt-1">Banks Synced</div>
//         </div>
//         <div className="card-glass p-6 rounded-2xl border border-[var(--credspy-border)]">
//           <div className="text-sm text-[var(--credspy-muted)]">{stats.lastUpdated}</div>
//           <div className="text-xs text-[var(--credspy-muted)]/70 mt-1">Last Updated</div>
//         </div>
//       </div>

//       {/* 🔥 GREAT.CARDS TABLE */}
//       {loading ? (
//         <div className="card-glass rounded-2xl border border-[var(--credspy-border)] py-24 flex flex-col items-center justify-center">
//           <div className="h-12 w-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
//           <p className="mt-4 text-sm text-[var(--credspy-muted)]">Loading Great.Cards...</p>
//         </div>
//       ) : (
//         <div className="card-glass rounded-2xl border border-[var(--credspy-border)] overflow-x-auto">
//           <div className="flex items-center justify-between p-6 border-b border-[var(--credspy-border)]">
//             <h2 className="text-xl font-bold text-white">Updated Cards ({greatCards.length})</h2>
//             <button 
//               onClick={loadGreatCards}
//               disabled={loading}
//               className="px-4 py-2 rounded-xl border border-[var(--credspy-border)] text-sm hover:bg-[var(--credspy-surface)] transition"
//             >
//               🔄 Refresh
//             </button>
//           </div>
//           <table className="w-full text-left text-sm min-w-[800px]">
//             <thead>
//               <tr className="border-b border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50">
//                 <th className="p-4 font-semibold text-white">Card Name</th>
//                 <th className="p-4 font-semibold text-[var(--credspy-muted)]">Bank</th>
//                 <th className="p-4 font-semibold text-[var(--credspy-muted)]">Annual Fee</th>
//                 <th className="p-4 font-semibold text-[var(--credspy-muted)]">USPs</th>
//                 <th className="p-4 font-semibold text-[var(--credspy-muted)]">Updated</th>
//               </tr>
//             </thead>
//             <tbody>
//               {greatCards.slice(0, 20).map((card) => (
//                 <tr key={card._id} className="border-b border-[var(--credspy-border)] hover:bg-[var(--credspy-surface)]/30 transition">
//                   <td className="p-4 font-medium text-[var(--credspy-text)] max-w-[250px] truncate">
//                     {card.title}
//                     {card.greatcards_id && (
//                       <span className="ml-2 px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">
//                         API
//                       </span>
//                     )}
//                   </td>
//                   <td className="p-4 text-[var(--credspy-muted)]">{card.bank}</td>
//                   <td className="p-4">{card.annual_fee_text || card.fees || '—'}</td>
//                   <td className="p-4">
//                     {card.product_usps?.[0]?.header ? (
//                       <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full">
//                         {card.product_usps[0].header}
//                       </span>
//                     ) : '—'}
//                   </td>
//                   <td className="p-4 text-xs text-[var(--credspy-muted)]">
//                     {card.last_updated ? new Date(card.last_updated).toLocaleDateString() : '—'}
//                   </td>
//                 </tr>
//               ))}
//               {greatCards.length === 0 && (
//                 <tr>
//                   <td colSpan={5} className="p-12 text-center text-[var(--credspy-muted)]">
//                     No Great.Cards data yet. Click "UPDATE ALL APIs" to sync!
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }


import { useState, useEffect } from 'react';  // ✅ COMPLETE IMPORT
import { Link } from 'react-router-dom';     // ✅ Link bhi add
import { updateGreatCards, getGreatCardsData } from '../../api';

export default function AdminGreatCards() {
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [stats, setStats] = useState({ cards: 0, banks: 0, lastUpdated: '' });
  const [greatCards, setGreatCards] = useState([]);

  const loadGreatCards = async () => {
    try {
      setLoading(true);
      const res = await getGreatCardsData();
      setGreatCards(res.data.cards || []);
      setStats({
        cards: res.data.cards?.length || 0,
        banks: res.data.stats?.banks || 0,
        lastUpdated: new Date().toLocaleString()
      });
    } catch (err) {
      console.error('Load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateAll = async () => {
    if (!confirm('🔄 Update ALL Great.Cards APIs?\n50+ Cards + Banks will be updated!')) return;
    
    setUpdating(true);
    try {
      const res = await updateGreatCards();
      alert(`✅ SUCCESS!\n${res.data.message}\nBanks: ${res.data.stats?.banks}\nCards: ${res.data.stats?.cards}`);
      loadGreatCards(); // Auto reload
    } catch (err) {
      alert('❌ Error: ' + (err.response?.data?.error || err.message));
    } finally {
      setUpdating(false);
    }
  };

  useEffect(() => {
    loadGreatCards();
  }, []);

  return (
    <div className="space-y-6">
      {/* HEADER + UPDATE BUTTON */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Great.Cards API</h1>
          <p className="mt-1 text-sm text-[var(--credspy-muted)]">
            Auto-sync 50+ credit cards + banks from Great.Cards API
          </p>
        </div>
        <button 
          onClick={handleUpdateAll}
          disabled={updating || loading}
          className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 px-8 py-3 text-sm font-bold text-white hover:from-emerald-600 hover:to-green-700 transition-all shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {updating ? (
            <>
              <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Updating...
            </>
          ) : (
            <>
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              UPDATE ALL APIs
            </>
          )}
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-glass p-6 rounded-2xl border border-[var(--credspy-border)]">
          <div className="text-3xl font-bold text-emerald-400">{stats.cards}</div>
          <div className="text-sm text-[var(--credspy-muted)] mt-1">Great.Cards</div>
        </div>
        <div className="card-glass p-6 rounded-2xl border border-[var(--credspy-border)]">
          <div className="text-3xl font-bold text-blue-400">{stats.banks}</div>
          <div className="text-sm text-[var(--credspy-muted)] mt-1">Banks Synced</div>
        </div>
        <div className="card-glass p-6 rounded-2xl border border-[var(--credspy-border)]">
          <div className="text-sm text-[var(--credspy-muted)]">{stats.lastUpdated}</div>
          <div className="text-xs text-[var(--credspy-muted)]/70 mt-1">Last Updated</div>
        </div>
      </div>

      {/* TABLE */}
      {loading ? (
        <div className="card-glass rounded-2xl border border-[var(--credspy-border)] py-24 flex flex-col items-center justify-center">
          <div className="h-12 w-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
          <p className="mt-4 text-sm text-[var(--credspy-muted)]">Loading Great.Cards...</p>
        </div>
      ) : (
        <div className="card-glass rounded-2xl border border-[var(--credspy-border)] overflow-x-auto">
          <div className="flex items-center justify-between p-6 border-b border-[var(--credspy-border)]">
            <h2 className="text-xl font-bold text-white">Updated Cards ({greatCards.length})</h2>
            <button 
              onClick={loadGreatCards}
              disabled={loading}
              className="px-4 py-2 rounded-xl border border-[var(--credspy-border)] text-sm hover:bg-[var(--credspy-surface)] transition"
            >
              🔄 Refresh
            </button>
          </div>
          <table className="w-full text-left text-sm min-w-[800px]">
            <thead>
              <tr className="border-b border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50">
                <th className="p-4 font-semibold text-white">Card Name</th>
                <th className="p-4 font-semibold text-[var(--credspy-muted)]">Bank</th>
                <th className="p-4 font-semibold text-[var(--credspy-muted)]">Annual Fee</th>
                <th className="p-4 font-semibold text-[var(--credspy-muted)]">Updated</th>
              </tr>
            </thead>
            <tbody>
              {greatCards.slice(0, 20).map((card) => (
                <tr key={card._id} className="border-b border-[var(--credspy-border)] hover:bg-[var(--credspy-surface)]/30 transition">
                  <td className="p-4 font-medium text-[var(--credspy-text)] max-w-[250px] truncate">
                    {card.title}
                    {card.greatcards_id && (
                      <span className="ml-2 px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">
                        API
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-[var(--credspy-muted)]">{card.bank}</td>
                  <td className="p-4">{card.annual_fee_text || card.fees || '—'}</td>
                  <td className="p-4 text-xs text-[var(--credspy-muted)]">
                    {card.last_updated ? new Date(card.last_updated).toLocaleDateString() : '—'}
                  </td>
                </tr>
              ))}
              {greatCards.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-[var(--credspy-muted)]">
                    No Great.Cards data yet. Click "UPDATE ALL APIs" to sync!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
