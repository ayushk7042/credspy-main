import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export default function AffiliateDashboard() {
  const { affiliateId } = useParams();
  const [stats, setStats] = useState({
    name: '', clicks: 0, leads: 0, earnings: 0, status: 'pending'
  });
  const [loading, setLoading] = useState(true);

  // 🔥 COPY FUNCTION
  const copyLink = (linkTemplate) => {
    const fullLink = linkTemplate.replace('{affiliateId}', affiliateId);
    navigator.clipboard.writeText(fullLink);
    // Visual feedback
    const btn = event.target;
    const original = btn.textContent;
    btn.textContent = '✅ Copied!';
    btn.style.background = '#10b981';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
    }, 2000);
  };

//   useEffect(() => {
//     fetch(`/api/dashboard/affiliate/${affiliateId}`)
//       .then(r => r.json())
//       .then(data => {
//         setStats(data);
//         setLoading(false);
//       })
//       .catch(() => setLoading(false));
//   }, [affiliateId]);


useEffect(() => {
  fetch(`http://localhost:5000/api/dashboard/affiliate/${affiliateId}`)  // Backend port
    .then(r => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.json();
    })
    .then(data => {
      setStats(data);
      setLoading(false);
    })
    .catch(err => {
      console.error('API Error:', err);
      setStats({ name: 'Error', clicks: 0, leads: 0, earnings: 0, status: 'error' });
      setLoading(false);
    });
}, [affiliateId]);



  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-20">
        <div className="flex flex-col items-center">
          <div className="animate-spin h-12 w-12 border-4 border-amber-500/30 border-t-amber-500 rounded-full mb-4" />
          <div className="text-white text-lg">Loading your stats...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* 🔥 HEADER */}
        <div className="text-center bg-white/10 backdrop-blur-xl rounded-3xl p-10 border border-white/20 shadow-2xl">
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent mb-6">
            Affiliate Dashboard
          </h1>
          <div className="text-3xl md:text-4xl font-bold text-white mb-4">{stats.name}</div>
          <div className={`inline-flex px-6 py-3 rounded-full text-xl font-bold border-4 ${
            stats.status === 'approved' 
              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-400/50 animate-pulse' 
              : 'bg-amber-500/20 text-amber-400 border-amber-400/50'
          }`}>
            {stats.status === 'approved' ? '✅ APPROVED' : '⏳ PENDING'}
          </div>
        </div>

        {/* 🔥 STATS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 text-center hover:border-amber-400/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <div className="text-4xl font-black text-amber-400 mb-2">{stats.clicks.toLocaleString()}</div>
            <div className="text-lg font-bold text-white mb-1">Total Clicks</div>
            <div className="text-sm text-white/70">Every visit tracked</div>
          </div>
          
          <div className="group bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 text-center hover:border-emerald-400/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <div className="text-4xl font-black text-emerald-400 mb-2">{stats.leads}</div>
            <div className="text-lg font-bold text-white mb-1">Approved Leads</div>
            <div className="text-sm text-white/70">₹900 each approved</div>
          </div>
          
          <div className="group bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 text-center hover:border-indigo-400/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <div className="text-4xl font-bold text-indigo-400 mb-2">₹{stats.earnings.toLocaleString()}</div>
            <div className="text-lg font-bold text-white mb-1">Total Earnings</div>
            <div className="text-sm text-white/70">Ready for payout</div>
          </div>
          
          <div className="group bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 text-center hover:border-purple-400/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <div className="text-2xl font-bold text-purple-400 mb-2">₹{Math.floor(stats.earnings/10)}</div>
            <div className="text-lg font-bold text-white mb-1">Daily Average</div>
            <div className="text-sm text-white/70">Keep this up! 🔥</div>
          </div>
        </div>

        {/* 🔥 PROMO LINKS */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 md:p-12">
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
            🚀 <span>Your Campaign Links</span>
          </h2>
          <div className="space-y-4">
            {/* MAIN LINK */}
            <div className="flex flex-col lg:flex-row gap-4 p-6 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-2xl hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                🏠
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-xl text-white mb-2">Main Landing Page</div>
                <div className="text-lg text-white/80 break-all font-mono bg-black/20 p-2 rounded-xl">
                  http://localhost:5173/?aff={affiliateId}
                </div>
              </div>
              <button 
                onClick={(e) => copyLink('http://localhost:5173/?aff={affiliateId}', e)}
                className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all whitespace-nowrap flex-shrink-0"
              >
                Copy Link
              </button>
            </div>

            {/* SBI LINK */}
            <div className="flex flex-col lg:flex-row gap-4 p-6 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 rounded-2xl hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                💳
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-xl text-white mb-2">SBI Elite (High Conversion)</div>
                <div className="text-lg text-white/80 break-all font-mono bg-black/20 p-2 rounded-xl">
                  http://localhost:5173/cards/sbi-elite?aff={affiliateId}
                </div>
              </div>
              <button 
                onClick={(e) => copyLink('http://localhost:5173/cards/sbi-elite?aff={affiliateId}', e)}
                className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all whitespace-nowrap flex-shrink-0"
              >
                Copy Link
              </button>
            </div>
          </div>
        </div>

        {/* 🔥 QUICK START */}
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-10 md:p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-8">🎯 Quick Start - Earn ₹20K/Month!</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-2xl border border-white/20 hover:border-amber-400/50 hover:bg-white/10 transition-all group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">📱</div>
              <div className="text-2xl font-bold text-white mb-2">WhatsApp Groups</div>
              <div className="text-lg text-white/80 mb-4">50+ Finance/Credit Card groups</div>
              <div className="text-amber-400 font-bold text-xl">FREE - 100 clicks/day</div>
            </div>
            <div className="p-8 rounded-2xl border border-white/20 hover:border-emerald-400/50 hover:bg-white/10 transition-all group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">📘</div>
              <div className="text-2xl font-bold text-white mb-2">Facebook Groups</div>
              <div className="text-lg text-white/80 mb-4">Credit Card communities</div>
              <div className="text-emerald-400 font-bold text-xl">FREE - Unlimited reach</div>
            </div>
            <div className="p-8 rounded-2xl border border-white/20 hover:border-purple-400/50 hover:bg-white/10 transition-all group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">💰</div>
              <div className="text-2xl font-bold text-white mb-2">FB Ads ₹500/day</div>
              <div className="text-lg text-white/80 mb-4">Targeted Delhi/NCR audience</div>
              <div className="text-purple-400 font-bold text-xl">₹20K/month profit</div>
            </div>
          </div>
        </div>

        {/* 🔥 FOOTER */}
        <div className="text-center text-white/60 text-sm py-8 border-t border-white/10">
          <p>Need help? Contact admin@credspy.in | Payouts every Friday</p>
        </div>
      </div>
    </div>
  );
}
