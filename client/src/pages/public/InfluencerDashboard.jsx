// pages/public/InfluencerDashboard.jsx - NEW ROUTE: /influencer/:id/dashboard
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getInfluencerDashboard } from '../../api';

export default function InfluencerDashboard() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getInfluencerDashboard(id).then(res => {
      setData(res.data);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="flex justify-center py-20">Loading...</div>;
  if (!data) return <div className="text-center py-20">Influencer not found</div>;

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
          {data.influencer.name}
        </h1>
        <div className="text-2xl text-emerald-500 font-bold mb-2">
          ₹{data.stats.earnings.toLocaleString()}
        </div>
        <div className="text-xl text-gray-400">{data.stats.conversionRate} conversion</div>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-gradient-to-br from-blue-500/20 p-6 rounded-2xl border border-blue-500/30 text-center">
          <div className="text-3xl font-bold text-blue-400">{data.influencer.clicks}</div>
          <div className="text-blue-300">Clicks</div>
        </div>
        <div className="bg-gradient-to-br from-emerald-500/20 p-6 rounded-2xl border border-emerald-500/30 text-center">
          <div className="text-3xl font-bold text-emerald-400">{data.influencer.leads}</div>
          <div className="text-emerald-300">Leads</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500/20 p-6 rounded-2xl border border-purple-500/30 text-center">
          <div className="text-3xl font-bold text-purple-400">{data.influencer.conversions}</div>
          <div className="text-purple-300">Conversions</div>
        </div>
        <div className="bg-gradient-to-br from-indigo-500/20 p-6 rounded-2xl border border-indigo-500/30 text-center">
          <div className="text-3xl font-bold text-indigo-400">₹{data.influencer.revenue}</div>
          <div className="text-indigo-300">Revenue</div>
        </div>
      </div>

      {/* COUPONS */}
      <div className="bg-gradient-to-r from-purple-500/10 p-8 rounded-3xl border border-purple-500/30 mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">🎁 Your Coupons</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.coupons.map(coupon => (
            <div key={coupon.code} className="bg-white/10 p-6 rounded-2xl border border-white/20 text-center backdrop-blur-sm">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent mb-2">
                {coupon.code}
              </div>
              <div className="text-2xl font-bold text-emerald-400 mb-4">
                {coupon.discount}% OFF
              </div>
              <div className="text-sm text-gray-300 mb-4">
                {coupon.usedCount}/{coupon.maxUses} used
              </div>
              <button className="w-full bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white py-3 px-6 rounded-xl font-bold text-lg shadow-lg hover:shadow-emerald-500/25 transition-all">
                📤 Share Coupon
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* RECENT LEADS */}
      <div className="bg-gradient-to-r from-emerald-500/10 p-8 rounded-3xl border border-emerald-500/30">
        <h2 className="text-2xl font-bold text-white mb-6">📞 Recent Leads</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.recentLeads.slice(0, 6).map(lead => (
            <div key={lead._id} className="bg-white/10 p-6 rounded-2xl border border-white/20">
              <div className="font-bold text-white mb-2">{lead.name}</div>
              <div className="text-sm text-emerald-300 mb-2">{lead.phone}</div>
              <div className="text-xs text-gray-400">{lead.email}</div>
              <div className="text-sm font-bold text-indigo-400 mt-4">
                {lead.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
