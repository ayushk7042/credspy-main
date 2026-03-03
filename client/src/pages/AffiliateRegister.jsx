import { useState } from 'react';
import { registerAffiliate } from '../api';

export default function AffiliateRegister() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', website: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess('');

    try {
      const result = await registerAffiliate(form);
      setSuccess(`✅ Success! Affiliate ID: ${result.data.affiliateId}`);
      e.target.reset();
      setForm({ name: '', email: '', phone: '', company: '', website: '' });
    } catch (error) {
      alert('❌ Error: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-emerald-900 py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent text-center mb-6">
          💰 Affiliate Program
        </h1>
        <p className="text-xl md:text-2xl text-white/80 text-center mb-16 max-w-2xl mx-auto leading-relaxed">
          Earn <strong>₹900 per approved lead!</strong> Run FB/Google ads & get paid weekly via UPI
        </p>

        <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12">
          {success && (
            <div className="mb-8 p-6 bg-emerald-500/20 border border-emerald-500/40 rounded-2xl text-emerald-100">
              <p className="font-bold text-lg mb-2">{success}</p>
              <p>Your links will be active after admin approval (24hrs)</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input name="name" placeholder="Full Name *" required 
                className="p-5 bg-white/10 border border-white/20 rounded-2xl text-white text-lg placeholder-white/50 focus:ring-4 focus:ring-emerald-500/30" 
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input name="phone" placeholder="Phone/WhatsApp *" type="tel" required 
                className="p-5 bg-white/10 border border-white/20 rounded-2xl text-white text-lg placeholder-white/50 focus:ring-4 focus:ring-emerald-500/30" 
                value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <input name="email" type="email" placeholder="Email *" required 
              className="p-5 bg-white/10 border border-white/20 rounded-2xl text-white text-lg placeholder-white/50 focus:ring-4 focus:ring-emerald-500/30 w-full" 
              value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input name="company" placeholder="Company/Agency" 
              className="p-5 bg-white/10 border border-white/20 rounded-2xl text-white text-lg placeholder-white/50 focus:ring-4 focus:ring-emerald-500/30 w-full" 
              value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            <input name="website" placeholder="Website (optional)" 
              className="p-5 bg-white/10 border border-white/20 rounded-2xl text-white text-lg placeholder-white/50 focus:ring-4 focus:ring-emerald-500/30 w-full" 
              value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
            
            <button disabled={loading} className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-black py-6 px-12 rounded-3xl text-xl shadow-2xl hover:shadow-emerald-500/25 disabled:opacity-50">
              {loading ? 'Submitting...' : '🚀 Join & Earn ₹900/Lead!'}
            </button>
          </form>

          <div className="mt-12 grid md:grid-cols-2 gap-8 p-8 bg-emerald-500/20 border border-emerald-500/40 rounded-2xl text-emerald-100">
            <div>
              <h3 className="text-2xl font-bold mb-4">💎 Commission</h3>
              <div className="space-y-2 text-lg">
                <div>✅ ₹500 per form fill</div>
                <div>✅ ₹400 approval bonus</div>
                <div><strong>₹900 TOTAL/lead</strong></div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">⚡ Payouts</h3>
              <div className="space-y-2 text-lg">
                <div>✅ Weekly UPI</div>
                <div>✅ Min ₹5000</div>
                <div>✅ Real-time dashboard</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
