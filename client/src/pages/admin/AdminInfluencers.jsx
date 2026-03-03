// // pages/admin/AdminInfluencers.jsx - NEW FILE (AdminAffiliates copy karke modify)
// import { useState, useEffect } from 'react';
// import { getInfluencersAdmin, createInfluencer, updateInfluencer, deleteInfluencer } from '../../api';

// export default function AdminInfluencers() {
//   const [influencers, setInfluencers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [form, setForm] = useState({
//     name: '', username: '', email: '', instagram: '', followers: 0, commissionRate: 10
//   });

//   const load = async () => {
//     setLoading(true);
//     try {
//       const res = await getInfluencersAdmin();
//       setInfluencers(res.data || []);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { load(); }, []);

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       await createInfluencer({ ...form });
// //       load();
// //       setShowForm(false);
// //       alert('✅ Influencer created!');
// //     } catch (err) {
// //       alert('❌ Error: ' + err.response?.data?.error);
// //     }
// //   };


// const handleSubmit = async (e) => {
//   e.preventDefault();
//   try {
//     // ✅ PURE JSON - No FormData confusion
//     const influencerData = {
//       name: form.name.trim(),
//       username: form.username.trim(),
//       email: form.email?.trim() || '',
//       instagram: form.instagram?.trim() || '',
//       followers: parseInt(form.followers) || 0,
//       commissionRate: parseFloat(form.commissionRate) || 10
//     };
    
//     console.log('🚀 SENDING:', influencerData);
    
//     await createInfluencer(influencerData);  // JSON only
//     load();
//     setShowForm(false);
//     setForm({ name: '', username: '', email: '', instagram: '', followers: 0, commissionRate: 10 });
//     alert('✅ Influencer created!');
//   } catch (err) {
//     console.error('❌ ERROR:', err.response?.data);
//     alert('❌ ' + (err.response?.data?.message || err.message));
//   }
// };




//   if (loading) return <div className="animate-pulse">Loading...</div>;

//   return (
//     <div className="space-y-8 p-6 max-w-7xl mx-auto">
//       <h1 className="text-3xl font-bold text-white">🌟 Influencer Management</h1>
      
//       {/* STATS */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//         <div className="bg-gradient-to-br from-purple-500/20 p-6 rounded-2xl border border-purple-500/30">
//           <p className="text-purple-300">Total Influencers</p>
//           <p className="text-3xl font-bold text-purple-400">{influencers.length}</p>
//         </div>
//         <div className="bg-gradient-to-br from-emerald-500/20 p-6 rounded-2xl border border-emerald-500/30">
//           <p className="text-emerald-300">Total Leads</p>
//           <p className="text-3xl font-bold text-emerald-400">
//             {influencers.reduce((sum, i) => sum + (i.leads || 0), 0)}
//           </p>
//         </div>
//         <div className="bg-gradient-to-br from-indigo-500/20 p-6 rounded-2xl border border-indigo-500/30">
//           <p className="text-indigo-300">Total Revenue</p>
//           <p className="text-3xl font-bold text-indigo-400">
//             ₹{influencers.reduce((sum, i) => sum + (i.revenue || 0), 0).toLocaleString()}
//           </p>
//         </div>
//         <div className="bg-gradient-to-br from-amber-500/20 p-6 rounded-2xl border border-amber-500/30">
//           <p className="text-amber-300">Top Conversion</p>
//           <p className="text-3xl font-bold text-amber-400">
//             {Math.max(...influencers.map(i => (i.conversions / i.clicks * 100 || 0).toFixed(1)))}%
//           </p>
//         </div>
//       </div>

//       {/* ADD BUTTON */}
//       <button 
//         onClick={() => setShowForm(true)}
//         className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-purple-500/25 transition-all"
//       >
//         ➕ Add Influencer
//       </button>

//       {/* FORM */}
//       {showForm && (
//         <div className="bg-gradient-to-br from-purple-500/10 p-8 rounded-3xl border border-purple-500/30 backdrop-blur-sm">
//           <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <input placeholder="Name *" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="p-4 rounded-2xl border border-purple-500/50 bg-white/10 text-white placeholder-purple-300 focus:border-purple-400" required />
//             <input placeholder="Username *" value={form.username} onChange={e => setForm({...form, username: e.target.value})} className="p-4 rounded-2xl border border-purple-500/50 bg-white/10 text-white placeholder-purple-300 focus:border-purple-400" required />
//             <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="p-4 rounded-2xl border border-purple-500/50 bg-white/10 text-white md:col-span-2" />
//             <input placeholder="Instagram @handle" value={form.instagram} onChange={e => setForm({...form, instagram: e.target.value})} className="p-4 rounded-2xl border border-purple-500/50 bg-white/10 text-white" />
//             <input type="number" placeholder="Followers" value={form.followers} onChange={e => setForm({...form, followers: e.target.value})} className="p-4 rounded-2xl border border-purple-500/50 bg-white/10 text-white" />
//             <input type="number" placeholder="Commission %" value={form.commissionRate} onChange={e => setForm({...form, commissionRate: e.target.value})} className="p-4 rounded-2xl border border-purple-500/50 bg-white/10 text-white" />
//             <button type="submit" className="md:col-span-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 px-8 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-purple-500/50 transition-all">
//               🚀 Create Influencer + Coupon
//             </button>
//           </form>
//         </div>
//       )}

//       {/* TABLE */}
//       <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden">
//         <table className="w-full">
//           <thead className="bg-gradient-to-r from-purple-500/20 to-pink-500/20">
//             <tr>
//               <th className="p-6 text-left text-white font-bold">Influencer</th>
//               <th className="p-6 text-left text-white font-bold">Link</th>
//               <th className="p-6 text-left text-white font-bold">Stats</th>
//               <th className="p-6 text-left text-white font-bold">Coupons</th>
//               <th className="p-6 text-left text-white font-bold">Earnings</th>
//               <th className="p-6 text-left text-white font-bold">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {influencers.map((inf) => (
//               <tr key={inf._id} className="border-b border-white/10 hover:bg-white/5">
//                 <td className="p-6">
//                   <div className="font-bold text-white">{inf.name}</div>
//                   <div className="text-purple-300 text-sm">@{inf.username}</div>
//                   <div className="text-sm text-gray-300">{inf.followers?.toLocaleString()} followers</div>
//                 </td>
//                 <td className="p-6 font-mono text-emerald-400 text-sm break-all">
//                   {inf.trackingLink}
//                   <button 
//                     onClick={() => navigator.clipboard.writeText(inf.trackingLink)}
//                     className="ml-2 px-2 py-1 bg-emerald-500/50 text-xs rounded text-emerald-100"
//                   >
//                     📋 Copy
//                   </button>
//                 </td>
//                 <td className="p-6">
//                   <div className="text-sm">👆 {inf.clicks || 0} clicks</div>
//                   <div className="text-sm">📞 {inf.leads || 0} leads</div>
//                   <div className="font-bold text-emerald-400">
//                     {((inf.conversions/inf.clicks)*100 || 0).toFixed(1)}% conv
//                   </div>
//                 </td>
//                 <td className="p-6">
//                   {inf.coupons?.map(c => (
//                     <div key={c.code} className="text-xs bg-gradient-to-r from-blue-500/30 to-indigo-500/30 px-3 py-1 rounded-full text-blue-200 mb-1">
//                       {c.code} ({c.usedCount}/{c.maxUses})
//                     </div>
//                   ))}
//                 </td>
//                 <td className="p-6 font-bold text-2xl text-indigo-400">
//                   ₹{((inf.revenue || 0) * (inf.commissionRate/100)).toLocaleString()}
//                 </td>
//                 <td className="p-6">
//                   <div className="flex gap-2">
//                     <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-700">Edit</button>
//                     <button className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700">Pay</button>
//                     <button className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700">Delete</button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }






// pages/admin/AdminInfluencers.jsx - COMPLETE UPDATED
import { useState, useEffect } from 'react';
import { 
  getInfluencersAdmin, 
  createInfluencer, 
  updateInfluencer, 
  deleteInfluencer,
  approveInfluencer 
} from '../../api';

export default function AdminInfluencers() {
  const [influencers, setInfluencers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '', username: '', email: '', instagram: '', followers: 0, commissionRate: 10, status: 'active'
  });

  const load = async () => {
    setLoading(true);
    try {
      const res = await getInfluencersAdmin();
      setInfluencers(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const influencerData = {
        name: form.name.trim(),
        username: form.username.trim(),
        email: form.email?.trim() || '',
        instagram: form.instagram?.trim() || '',
        followers: parseInt(form.followers) || 0,
        commissionRate: parseFloat(form.commissionRate) || 10,
        status: form.status
      };
      
      console.log('🚀 SENDING:', influencerData);
      
      if (editingId) {
        await updateInfluencer(editingId, influencerData);
      } else {
        await createInfluencer(influencerData);
      }
      
      load();
      setShowForm(false);
      setEditingId(null);
      setForm({ name: '', username: '', email: '', instagram: '', followers: 0, commissionRate: 10, status: 'active' });
      alert(editingId ? '✅ Updated!' : '✅ Influencer created!');
    } catch (err) {
      console.error('❌ ERROR:', err.response?.data);
      alert('❌ ' + (err.response?.data?.message || err.message));
    }
  };

  const handleEdit = (influencer) => {
    setForm({
      name: influencer.name,
      username: influencer.username,
      email: influencer.email || '',
      instagram: influencer.instagram || '',
      followers: influencer.followers || 0,
      commissionRate: influencer.commissionRate || 10,
      status: influencer.status || 'active'
    });
    setEditingId(influencer._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this influencer?')) return;
    try {
      await deleteInfluencer(id);
      load();
      alert('✅ Deleted!');
    } catch (err) {
      alert('❌ Delete failed');
    }
  };

  const handleApprove = async (id) => {
    try {
      await approveInfluencer(id);
      load();
      alert('✅ Approved & Activated!');
    } catch (err) {
      alert('❌ Approval failed');
    }
  };

  if (loading) return <div className="animate-pulse p-20">Loading influencers...</div>;

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-white">🌟 Influencer Management</h1>
      
      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-purple-500/20 p-6 rounded-2xl border border-purple-500/30">
          <p className="text-purple-300">Total</p>
          <p className="text-3xl font-bold text-purple-400">{influencers.length}</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-500/20 p-6 rounded-2xl border border-emerald-500/30">
          <p className="text-emerald-300">Total Leads</p>
          <p className="text-3xl font-bold text-emerald-400">
            {influencers.reduce((sum, i) => sum + (i.leads || 0), 0)}
          </p>
        </div>
        <div className="bg-gradient-to-br from-indigo-500/20 p-6 rounded-2xl border border-indigo-500/30">
          <p className="text-indigo-300">Total Revenue</p>
          <p className="text-3xl font-bold text-indigo-400">
            ₹{influencers.reduce((sum, i) => sum + (i.revenue || 0), 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-gradient-to-br from-amber-500/20 p-6 rounded-2xl border border-amber-500/30">
          <p className="text-amber-300">Pending</p>
          <p className="text-3xl font-bold text-amber-400">
            {influencers.filter(i => i.status === 'pending').length}
          </p>
        </div>
      </div>

      {/* ADD/EDIT BUTTON */}
      <button 
        onClick={() => {
          setEditingId(null);
          setShowForm(true);
          setForm({ name: '', username: '', email: '', instagram: '', followers: 0, commissionRate: 10, status: 'active' });
        }}
        className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-purple-500/25 transition-all"
      >
        {editingId ? '✏️ Edit Influencer' : '➕ Add Influencer'}
      </button>

      {/* FORM */}
      {showForm && (
        <div className="bg-gradient-to-br from-purple-500/10 p-8 rounded-3xl border border-purple-500/30 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              placeholder="Name *" 
              value={form.name} 
              onChange={e => setForm({...form, name: e.target.value})}
              className="p-4 rounded-2xl border border-purple-500/50 bg-white/10 text-white placeholder-purple-300 focus:border-purple-400" 
              required 
            />
            <input 
              placeholder="Username *" 
              value={form.username} 
              onChange={e => setForm({...form, username: e.target.value})}
              className="p-4 rounded-2xl border border-purple-500/50 bg-white/10 text-white placeholder-purple-300 focus:border-purple-400" 
              required 
            />
            <input 
              type="email" 
              placeholder="Email" 
              value={form.email} 
              onChange={e => setForm({...form, email: e.target.value})}
              className="p-4 rounded-2xl border border-purple-500/50 bg-white/10 text-white md:col-span-2 placeholder-purple-300 focus:border-purple-400" 
            />
            <input 
              placeholder="Instagram @handle" 
              value={form.instagram} 
              onChange={e => setForm({...form, instagram: e.target.value})}
              className="p-4 rounded-2xl border border-purple-500/50 bg-white/10 text-white placeholder-purple-300 focus:border-purple-400" 
            />
            <input 
              type="number" 
              placeholder="Followers" 
              value={form.followers} 
              onChange={e => setForm({...form, followers: e.target.value})}
              className="p-4 rounded-2xl border border-purple-500/50 bg-white/10 text-white placeholder-purple-300 focus:border-purple-400" 
            />
            <input 
              type="number" 
              placeholder="Commission %" 
              value={form.commissionRate} 
              onChange={e => setForm({...form, commissionRate: e.target.value})}
              className="p-4 rounded-2xl border border-purple-500/50 bg-white/10 text-white placeholder-purple-300 focus:border-purple-400" 
            />
            <select 
              value={form.status} 
              onChange={e => setForm({...form, status: e.target.value})}
              className="p-4 rounded-2xl border border-purple-500/50 bg-white/10 text-white md:col-span-2"
            >
              <option value="pending">⏳ Pending</option>
              <option value="active">✅ Active</option>
              <option value="suspended">⛔ Suspended</option>
            </select>
            <button type="submit" className="md:col-span-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 px-8 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-purple-500/50 transition-all">
              {editingId ? '💾 Update Influencer' : '🚀 Create Influencer'}
            </button>
          </form>
        </div>
      )}

      {/* TABLE */}
      <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-purple-500/20 to-pink-500/20">
            <tr>
              <th className="p-6 text-left text-white font-bold">Influencer</th>
              <th className="p-6 text-left text-white font-bold">Link</th>
              <th className="p-6 text-left text-white font-bold">Stats</th>
              <th className="p-6 text-left text-white font-bold">Status</th>
              <th className="p-6 text-left text-white font-bold">Earnings</th>
              <th className="p-6 text-left text-white font-bold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {influencers.map((inf) => (
              <tr key={inf._id} className="border-b border-white/10 hover:bg-white/5">
                <td className="p-6">
                  <div className="font-bold text-white">{inf.name}</div>
                  <div className="text-purple-300 text-sm">@{inf.username}</div>
                  <div className="text-sm text-gray-300">{inf.followers?.toLocaleString()} followers</div>
                </td>
                <td className="p-6 font-mono text-emerald-400 text-sm break-all">
                  {inf.trackingLink}
                  <button 
                    onClick={() => navigator.clipboard.writeText(inf.trackingLink)}
                    className="ml-2 px-2 py-1 bg-emerald-500/50 text-xs rounded text-emerald-100"
                  >
                    📋 Copy
                  </button>
                </td>
                <td className="p-6">
                  <div className="text-sm">👆 {inf.clicks || 0} clicks</div>
                  <div className="text-sm">📞 {inf.leads || 0} leads</div>
                  <div className="font-bold text-emerald-400">
                    {((inf.conversions/inf.clicks)*100 || 0).toFixed(1)}% conv
                  </div>
                </td>
                <td className="p-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    inf.status === 'active' ? 'bg-emerald-500/30 text-emerald-300' :
                    inf.status === 'pending' ? 'bg-amber-500/30 text-amber-300' :
                    'bg-red-500/30 text-red-300'
                  }`}>
                    {inf.status === 'active' ? '✅ Active' :
                     inf.status === 'pending' ? '⏳ Pending' : '⛔ Suspended'}
                  </span>
                </td>
                <td className="p-6 font-bold text-2xl text-indigo-400">
                  ₹{((inf.revenue || 0) * (inf.commissionRate/100)).toLocaleString()}
                </td>
                <td className="p-6">
                  <div className="flex gap-2 flex-wrap">
                    {inf.status === 'pending' && (
                      <button 
                        onClick={() => handleApprove(inf._id)}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs rounded-lg font-bold"
                      >
                        ✅ Approve
                      </button>
                    )}
                    <button 
                      onClick={() => handleEdit(inf)}
                      className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-lg"
                    >
                      ✏️ Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(inf._id)}
                      className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded-lg"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {influencers.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-2xl mb-4">📭 No influencers yet</p>
          <p>Use "Add Influencer" to get started!</p>
        </div>
      )}
    </div>
  );
}
