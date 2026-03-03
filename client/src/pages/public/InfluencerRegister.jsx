// pages/public/InfluencerRegister.jsx - /influencer/register
import { useState } from 'react';
import { registerInfluencer } from '../../api'; // NEW API

export default function InfluencerRegister() {
  const [form, setForm] = useState({
    name: '', username: '', email: '', instagram: '', followers: 0, phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await registerInfluencer(form);
      setSuccess('✅ Application sent! Admin will review & approve.');
      setForm({ name: '', username: '', email: '', instagram: '', followers: 0, phone: '' });
    } catch (err) {
      alert('❌ ' + err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          🌟 Become Influencer Partner
        </h1>
        <p className="text-xl text-gray-300 mt-4">Earn 10-20% commission on every lead!</p>
      </div>

      {success ? (
        <div className="bg-emerald-500/20 p-8 rounded-3xl border border-emerald-500/50 text-center">
          <div className="text-3xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-emerald-400 mb-4">{success}</h2>
          <p className="text-emerald-200">Admin will contact you within 24 hours!</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white/5 p-8 rounded-3xl backdrop-blur-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              placeholder="Full Name *" required
              value={form.name} onChange={e => setForm({...form, name: e.target.value})}
              className="p-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-white/70"
            />
            <input 
              placeholder="Username (rahulreels)" required
              value={form.username} onChange={e => setForm({...form, username: e.target.value})}
              className="p-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-white/70"
            />
          </div>
          
          <input 
            type="email" placeholder="Email *" required
            value={form.email} onChange={e => setForm({...form, email: e.target.value})}
            className="w-full p-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-white/70"
          />
          
          <input 
            placeholder="Instagram @handle" required
            value={form.instagram} onChange={e => setForm({...form, instagram: e.target.value})}
            className="w-full p-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-white/70"
          />
          
          <input 
            type="tel" placeholder="WhatsApp Number"
            value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
            className="w-full p-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-white/70"
          />
          
          <input 
            type="number" placeholder="Followers (approx)"
            value={form.followers} onChange={e => setForm({...form, followers: e.target.value})}
            className="w-full p-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-white/70"
          />
          
          <button 
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 px-8 rounded-3xl font-bold text-xl shadow-2xl"
          >
            {loading ? '⏳ Processing...' : '🚀 Join Influencer Program'}
          </button>
        </form>
      )}
    </div>
  );
}
