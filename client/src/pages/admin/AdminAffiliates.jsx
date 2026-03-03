// // import { useState, useEffect } from 'react';
// // import { getAffiliatesAdmin, createAffiliate, updateAffiliate, deleteAffiliate } from '../../api';

// // export default function AdminAffiliates() {
// //   const [list, setList] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [showForm, setShowForm] = useState(false);
// //   const [editing, setEditing] = useState(null);
// //   const [form, setForm] = useState({ name: '', company: '', affiliateUrl: '', description: '', category: '', commission: '', trackingCode: '', isActive: true, order: 0, image: null });

// //   const load = () => { setLoading(true); getAffiliatesAdmin().then((r) => setList(r.data || [])).finally(() => setLoading(false)); };
// //   useEffect(() => { load(); }, []);


// // // const approveAffiliate = async (id) => {
// // //   if (!confirm('Approve this affiliate? They can start earning immediately!')) return;
// // //   try {
// // //     await API.patch(`/affiliates/${id}/approve`);
// // //     load();
// // //     alert('✅ Approved! Affiliate can now promote: credspy.in/?aff=THEIR_ID');
// // //   } catch (err) {
// // //     alert('Error: ' + (err.response?.data?.message || 'Try again'));
// // //   }
// // // };


// // const approveAffiliate = async (id) => {
// //   if (!confirm('Approve this affiliate? They can start earning immediately!')) return;
// //   try {
// //     // 👇 YE LINE CHANGE KARO - API direct import nahi hai
// //     await fetch(`/api/affiliates/${id}/approve`, { 
// //       method: 'PATCH',
// //       headers: { 
// //         'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
// //         'Content-Type': 'application/json'
// //       }
// //     });
// //     load();
// //     alert('✅ Approved! Affiliate active!');
// //   } catch (err) {
// //     alert('Error: ' + err.message);
// //   }
// // };




// //   const openAdd = () => { setShowForm(true); setEditing(null); setForm({ name: '', company: '', affiliateUrl: '', description: '', category: '', commission: '', trackingCode: '', isActive: true, order: 0, image: null }); };
// //   const openEdit = (a) => { setShowForm(true); setEditing(a._id); setForm({ name: a.name || '', company: a.company || '', affiliateUrl: a.affiliateUrl || '', description: a.description || '', category: a.category || '', commission: a.commission || '', trackingCode: a.trackingCode || '', isActive: a.isActive !== false, order: a.order || 0, image: null }); };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     const fd = new FormData();
// //     fd.append('name', form.name);
// //     fd.append('affiliateUrl', form.affiliateUrl);
// //     if (form.company) fd.append('company', form.company);
// //     if (form.description) fd.append('description', form.description);
// //     if (form.category) fd.append('category', form.category);
// //     if (form.commission) fd.append('commission', form.commission);
// //     if (form.trackingCode) fd.append('trackingCode', form.trackingCode);
// //     fd.append('isActive', form.isActive);
// //     fd.append('order', String(form.order));
// //     if (form.image) fd.append('image', form.image);
// //     try {
// //       if (editing) await updateAffiliate(editing, fd); else await createAffiliate(fd);
// //       load(); setShowForm(false); setEditing(null);
// //     } catch (err) { alert(err.response?.data?.message || 'Error'); }
// //   };

// //   const handleDelete = async (id) => {
// //     if (!confirm('Delete?')) return;
// //     try { await deleteAffiliate(id); load(); } catch (err) { alert(err.response?.data?.message || 'Error'); }
// //   };

// //   return (
// //     <div>
// //       <h1 className="text-2xl font-bold text-white">Affiliates</h1>
// //       <button type="button" onClick={openAdd} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-600 transition-colors shadow-lg hover:shadow-amber-500/30">
// //         <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
// //         Add Affiliate
// //       </button>
// //       {showForm && (
// //         <form onSubmit={handleSubmit} className="mt-6 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-6 space-y-4">
// //           <input type="text" placeholder="Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" required />
// //           <input type="text" placeholder="Company" value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" />
// //           <input type="url" placeholder="Affiliate URL" value={form.affiliateUrl} onChange={(e) => setForm((f) => ({ ...f, affiliateUrl: e.target.value }))} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" required />
// //           <textarea placeholder="Description" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={2} className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" />
// //           <div className="flex gap-4 flex-wrap">
// //             <input type="text" placeholder="Category" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" />
// //             <input type="text" placeholder="Commission" value={form.commission} onChange={(e) => setForm((f) => ({ ...f, commission: e.target.value }))} className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" />
// //             <input type="number" placeholder="Order" value={form.order} onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) || 0 }))} className="w-24 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white" />
// //           </div>
// //           <label className="flex items-center gap-2 text-white"><input type="checkbox" checked={form.isActive} onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))} /> Active</label>
// //           <input type="file" accept="image/*" onChange={(e) => setForm((f) => ({ ...f, image: e.target.files?.[0] || null }))} className="text-sm text-[var(--credspy-muted)]" />
// //           <div className="flex gap-2"><button type="submit" className="btn-primary">Save</button><button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-[var(--credspy-border)] px-4 py-2 text-[var(--credspy-muted)]">Cancel</button></div>
// //         </form>
// //       )}
// //       {!loading && list.length > 0 && (
// //         <div className="mt-6 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] overflow-x-auto">
// //           <table className="w-full text-left text-sm">
// //             <thead><tr className="border-b border-[var(--credspy-border)]"><th className="p-4 text-white">Name</th><th className="p-4 text-white">Company</th><th className="p-4 text-white">Active</th><th className="p-4 text-white">Actions</th></tr></thead>
// //             {/* <tbody>


// // {list.map((a) => (
// //   <tr key={a._id} className="border-b border-[var(--credspy-border)]">
// //     <td className="p-4 text-[var(--credspy-text)] font-medium">{a.name}</td>
// //     <td className="p-4 text-emerald-400 font-mono text-sm">{a.affiliateId || 'N/A'}</td>
// //     <td className="p-4">
// //       <span className={`px-3 py-1 rounded-full text-xs font-medium ${
// //         a.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' :
// //         a.status === 'pending' ? 'bg-amber-500/20 text-amber-400' : 'bg-red-500/20 text-red-400'
// //       }`}>
// //         {a.status || 'pending'}
// //       </span>
// //     </td>
// //     <td className="p-4 text-blue-400 font-bold">{a.clicks || 0}</td>
// //     <td className="p-4 text-emerald-400 font-bold">{a.leads || 0}</td>
// //     <td className="p-4 text-indigo-400 font-bold">₹{(a.totalEarnings || 0).toLocaleString()}</td>
// //     <td className="p-4 flex gap-2 flex-wrap">
// //       {a.status === 'pending' && (
// //         <button onClick={() => approveAffiliate(a._id)} 
// //           className="px-3 py-1 bg-emerald-500/90 hover:bg-emerald-600 text-white text-xs rounded-lg font-medium">
// //           ✅ Approve
// //         </button>
// //       )}
// //       <button onClick={() => openEdit(a)} className="text-amber-400 hover:underline text-sm">Edit</button>
// //       <button onClick={() => handleDelete(a._id)} className="text-red-400 hover:underline text-sm">Delete</button>
// //     </td>
// //   </tr>
// // ))}




// //               {list.map((a) => (
// //                 <tr key={a._id} className="border-b border-[var(--credspy-border)]">
// //                   <td className="p-4 text-[var(--credspy-text)]">{a.name}</td>
// //                   <td className="p-4 text-[var(--credspy-muted)]">{a.company}</td>
// //                   <td className="p-4">{a.isActive ? 'Yes' : 'No'}</td>
// //                   <td className="p-4 flex gap-2"><button type="button" onClick={() => openEdit(a)} className="text-amber-400 hover:underline">Edit</button><button type="button" onClick={() => handleDelete(a._id)} className="text-red-400 hover:underline">Delete</button></td>
// //                 </tr>
// //               ))}
// //             </tbody> */}




// // <tbody>
// // {list.map((a) => (
// //   <tr key={a._id} className="border-b border-[var(--credspy-border)]">
// //     <td className="p-4 text-[var(--credspy-text)] font-medium">{a.name}</td>
// //     <td className="p-4 text-emerald-400 font-mono text-sm">{a.affiliateId || 'N/A'}</td>
// //     <td className="p-4">
// //       <span className={`px-3 py-1 rounded-full text-xs font-medium ${
// //         a.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' :
// //         a.status === 'pending' ? 'bg-amber-500/20 text-amber-400' : 'bg-red-500/20 text-red-400'
// //       }`}>
// //         {a.status || 'pending'}
// //       </span>
// //     </td>
// //     <td className="p-4 text-blue-400 font-bold">{a.clicks || 0}</td>
// //     <td className="p-4 text-emerald-400 font-bold">{a.leads || 0}</td>
// //     <td className="p-4 text-indigo-400 font-bold">₹{(a.totalEarnings || 0).toLocaleString()}</td>
// //     <td className="p-4 flex gap-2 flex-wrap">
// //       {a.status === 'pending' && (
// //         <button onClick={() => approveAffiliate(a._id)} 
// //           className="px-3 py-1 bg-emerald-500/90 hover:bg-emerald-600 text-white text-xs rounded-lg font-medium">
// //           ✅ Approve
// //         </button>
// //       )}
// //       <button onClick={() => openEdit(a)} className="text-amber-400 hover:underline text-sm">Edit</button>
// //       <button onClick={() => handleDelete(a._id)} className="text-red-400 hover:underline text-sm">Delete</button>
// //     </td>
// //   </tr>
// // ))}
// // </tbody>





// //           </table>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }







// import { useState, useEffect } from 'react';
// import { getAffiliatesAdmin, createAffiliate, updateAffiliate, deleteAffiliate } from '../../api';

// export default function AdminAffiliates() {
//   const [list, setList] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [editing, setEditing] = useState(null);
//   const [form, setForm] = useState({ 
//     name: '', company: '', affiliateUrl: '', description: '', 
//     category: '', commission: '', trackingCode: '', isActive: true, order: 0, image: null 
//   });

//   const load = () => { 
//     setLoading(true); 
//     getAffiliatesAdmin().then((r) => setList(r.data || [])).finally(() => setLoading(false)); 
//   };
  
//   useEffect(() => { load(); }, []);

//   const approveAffiliate = async (id) => {
//     if (!confirm('Approve this affiliate? They can start earning immediately!')) return;
//     try {
//       await fetch(`/api/affiliates/${id}/approve`, { 
//         method: 'PATCH',
//         headers: { 
//           'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
//           'Content-Type': 'application/json'
//         }
//       });
//       load();
//       alert('✅ Approved! Affiliate active!');
//     } catch (err) {
//       alert('Error: ' + err.message);
//     }
//   };

//   const openAdd = () => { 
//     setShowForm(true); 
//     setEditing(null); 
//     setForm({ name: '', company: '', affiliateUrl: '', description: '', category: '', commission: '', trackingCode: '', isActive: true, order: 0, image: null }); 
//   };
  
//   const openEdit = (a) => { 
//     setShowForm(true); 
//     setEditing(a._id); 
//     setForm({ 
//       name: a.name || '', company: a.company || '', affiliateUrl: a.affiliateUrl || '', 
//       description: a.description || '', category: a.category || '', commission: a.commission || '', 
//       trackingCode: a.trackingCode || '', isActive: a.isActive !== false, order: a.order || 0, image: null 
//     }); 
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const fd = new FormData();
//     fd.append('name', form.name);
//     fd.append('affiliateUrl', form.affiliateUrl);
//     if (form.company) fd.append('company', form.company);
//     if (form.description) fd.append('description', form.description);
//     if (form.category) fd.append('category', form.category);
//     if (form.commission) fd.append('commission', form.commission);
//     if (form.trackingCode) fd.append('trackingCode', form.trackingCode);
//     fd.append('isActive', form.isActive);
//     fd.append('order', String(form.order));
//     if (form.image) fd.append('image', form.image);
    
//     try {
//       if (editing) await updateAffiliate(editing, fd); 
//       else await createAffiliate(fd);
//       load(); 
//       setShowForm(false); 
//       setEditing(null);
//     } catch (err) { 
//       alert(err.response?.data?.message || 'Error'); 
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!confirm('Delete?')) return;
//     try { 
//       await deleteAffiliate(id); 
//       load(); 
//     } catch (err) { 
//       alert(err.response?.data?.message || 'Error'); 
//     }
//   };



//   const makeDSA = async (affiliateId) => {
//   if (!confirm('Make this affiliate a DSA? They will get their own leads!')) return;
  
//   try {
//     const response = await fetch(`/api/affiliates/${affiliateId}/make-dsa`, {
//       method: 'PATCH',
//       headers: {
//         'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
//         'Content-Type': 'application/json'
//       }
//     });
    
//     if (response.ok) {
//       alert('✅ DSA Created! Affiliate now gets leads automatically.');
//       load();  // Refresh table
//     } else {
//       alert('❌ Error creating DSA');
//     }
//   } catch (err) {
//     alert('❌ Network error: ' + err.message);
//   }
// };



//   if (loading) {
//     return (
//       <div className="flex flex-col items-center justify-center py-24">
//         <div className="h-12 w-12 animate-spin rounded-full border-4 border-amber-500/30 border-t-amber-500" />
//         <p className="mt-4 text-sm text-[var(--credspy-muted)]">Loading affiliates…</p>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-8">
//       <div>
//         <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">👥 Affiliate Management</h1>
//         <p className="text-sm text-[var(--credspy-muted)]">Manage affiliates, approve earnings, track performance</p>
//       </div>

//       {/* ADD BUTTON */}
//       <button 
//         type="button" 
//         onClick={openAdd} 
//         className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3 text-sm font-semibold text-white hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg hover:shadow-amber-500/30"
//       >
//         <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//         </svg>
//         Add Affiliate
//       </button>

//       {/* FORM */}
//       {showForm && (
//         <form onSubmit={handleSubmit} className="rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-8 space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <input 
//               type="text" 
//               placeholder="Full Name *" 
//               value={form.name} 
//               onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} 
//               className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white placeholder-[var(--credspy-muted)] focus:border-amber-500 focus:ring-1 focus:ring-amber-500/50 transition-all" 
//               required 
//             />
//             <input 
//               type="text" 
//               placeholder="Company" 
//               value={form.company} 
//               onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} 
//               className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white placeholder-[var(--credspy-muted)] focus:border-amber-500 focus:ring-1 focus:ring-amber-500/50 transition-all" 
//             />
//           </div>
          
//           <input 
//             type="url" 
//             placeholder="Affiliate URL (e.g. https://partner.com) *" 
//             value={form.affiliateUrl} 
//             onChange={(e) => setForm((f) => ({ ...f, affiliateUrl: e.target.value }))} 
//             className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white placeholder-[var(--credspy-muted)] focus:border-amber-500 focus:ring-1 focus:ring-amber-500/50 transition-all" 
//             required 
//           />
          
//           <textarea 
//             placeholder="Description (optional)" 
//             value={form.description} 
//             onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} 
//             rows={3} 
//             className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white placeholder-[var(--credspy-muted)] focus:border-amber-500 focus:ring-1 focus:ring-amber-500/50 transition-all resize-vertical"
//           />
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <input 
//               type="text" 
//               placeholder="Category" 
//               value={form.category} 
//               onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} 
//               className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white placeholder-[var(--credspy-muted)]" 
//             />
//             <input 
//               type="text" 
//               placeholder="Commission %" 
//               value={form.commission} 
//               onChange={(e) => setForm((f) => ({ ...f, commission: e.target.value }))} 
//               className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white placeholder-[var(--credspy-muted)]" 
//             />
//             <input 
//               type="number" 
//               placeholder="Order (display priority)" 
//               value={form.order} 
//               onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) || 0 }))} 
//               className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-3 text-white" 
//             />
//           </div>
          
//           <div className="flex items-center gap-3">
//             <input 
//               type="checkbox" 
//               id="isActive" 
//               checked={form.isActive} 
//               onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))} 
//               className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-[var(--credspy-border)] rounded"
//             />
//             <label htmlFor="isActive" className="text-white font-medium">Active (can earn commissions)</label>
//           </div>
          
//           <input 
//             type="file" 
//             accept="image/*" 
//             onChange={(e) => setForm((f) => ({ ...f, image: e.target.files?.[0] || null }))} 
//             className="text-sm text-[var(--credspy-muted)] file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-amber-500/90 file:text-white hover:file:bg-amber-600 transition-colors"
//           />
          
//           <div className="flex gap-3">
//             <button type="submit" className="btn-primary px-8 py-3 flex-1">
//               {editing ? 'Update' : 'Create'} Affiliate
//             </button>
//             <button 
//               type="button" 
//               onClick={() => setShowForm(false)} 
//               className="px-8 py-3 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] text-[var(--credspy-text)] hover:bg-[var(--credspy-card)] transition-all flex-1"
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       )}

//       {/* TABLE */}
//       {!loading && list.length > 0 && (
//         <div className="rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] overflow-x-auto">
//           <div className="p-6 border-b border-[var(--credspy-border)]">
//             <h2 className="text-xl font-semibold text-white">Affiliate List ({list.length})</h2>
//           </div>
//           <table className="w-full text-left text-sm">
//             <thead>
//               <tr className="border-b border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50">
//                 <th className="p-4 text-white font-semibold">Name</th>
//                 <th className="p-4 text-white font-semibold">Affiliate ID</th>
//                 <th className="p-4 text-white font-semibold">Status</th>

//  <th className="p-4 text-white font-semibold">DSA Status</th>  {/* 🔥 YE NEW ADD! */}

//                 <th className="p-4 text-white font-semibold">Clicks</th>
//                 <th className="p-4 text-white font-semibold">Leads</th>
//                 <th className="p-4 text-white font-semibold">Earnings</th>
//                 <th className="p-4 text-white font-semibold">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {list.map((a) => (
//                 <tr key={a._id} className="border-b border-[var(--credspy-border)] hover:bg-[var(--credspy-surface)]/50 transition-colors">
//                   <td className="p-4 font-medium text-[var(--credspy-text)]">{a.name}</td>
//                   <td className="p-4 font-mono text-emerald-400 text-sm">{a.affiliateId || 'N/A'}</td>
//                   <td className="p-4">
//                     <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                       a.isActive 
//                         ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
//                         : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
//                     }`}>
//                       {a.isActive ? '✅ Active' : '⏸️ Inactive'}
//                     </span>
//                   </td>

// <td className="p-4">
//   <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//     a.dsaActive 
//       ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
//       : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
//   }`}>
//     {a.dsaActive ? '✅ DSA Active' : '➕ Make DSA'}
//   </span>
// </td>



// <td className="p-4 flex gap-2 flex-wrap">
//   {!a.dsaActive && (
//     <button 
//       onClick={() => makeDSA(a._id)} 
//       className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs rounded-xl font-semibold shadow-lg hover:shadow-emerald-500/50 transition-all"
//     >
//       🚀 Assign DSA
//     </button>
//   )}
//   <button onClick={() => openEdit(a)} className="px-3 py-1 bg-amber-500/90 hover:bg-amber-600 text-white text-xs rounded-lg font-medium">✏️ Edit</button>
//   <button onClick={() => handleDelete(a._id)} className="px-3 py-1 bg-red-500/90 hover:bg-red-600 text-white text-xs rounded-lg font-medium">🗑️ Delete</button>
// </td>




//                   <td className="p-4 text-blue-400 font-bold">{a.clicks || 0}</td>
//                   <td className="p-4 text-emerald-400 font-bold">{a.leads || 0}</td>
//                   <td className="p-4 text-indigo-400 font-bold">₹{(a.totalEarnings || 0).toLocaleString()}</td>
//                   <td className="p-4 flex gap-2 flex-wrap">
//                     <button 
//                       onClick={() => openEdit(a)} 
//                       className="px-3 py-1 bg-amber-500/90 hover:bg-amber-600 text-white text-xs rounded-lg font-medium transition-all"
//                     >
//                       ✏️ Edit
//                     </button>
//                     <button 
//                       onClick={() => handleDelete(a._id)} 
//                       className="px-3 py-1 bg-red-500/90 hover:bg-red-600 text-white text-xs rounded-lg font-medium transition-all"
//                     >
//                       🗑️ Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {!loading && list.length === 0 && (
//         <div className="text-center py-16 rounded-2xl border-2 border-dashed border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50">
//           <p className="text-2xl text-[var(--credspy-muted)] mb-2">📭 No affiliates yet</p>
//           <p className="text-sm text-[var(--credspy-muted)] mb-6">Add your first affiliate to get started</p>
//           <button onClick={openAdd} className="btn-primary px-8 py-3">Add First Affiliate</button>
//         </div>
//       )}
//     </div>
//   );
// }








import { useState, useEffect } from 'react';
import { getAffiliatesAdmin, createAffiliate, updateAffiliate, deleteAffiliate } from '../../api';

export default function AdminAffiliates() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ 
    name: '', company: '', affiliateUrl: '', description: '', 
    category: '', commission: '', trackingCode: '', isActive: true, order: 0, image: null 
  });

  const load = () => { 
    setLoading(true); 
    getAffiliatesAdmin().then((r) => setList(r.data || [])).finally(() => setLoading(false)); 
  };
  
  useEffect(() => { load(); }, []);

  const approveAffiliate = async (id) => {
    if (!confirm('Approve this affiliate? They can start earning immediately!')) return;
    try {
      await fetch(`/api/affiliates/${id}/approve`, { 
        method: 'PATCH',
        headers: { 
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
          'Content-Type': 'application/json'
        }
      });
      load();
      alert('✅ Approved! Affiliate active!');
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const makeDSA = async (affiliateId) => {
    if (!confirm('Make this affiliate a DSA? They will get their own leads!')) return;
    try {
      const response = await fetch(`/api/affiliates/${affiliateId}/make-dsa`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
          'Content-Type': 'application/json'
        }
      });
      if (response.ok) {
        alert('✅ DSA Created! Affiliate now gets leads automatically.');
        load();
      } else {
        alert('❌ Error creating DSA');
      }
    } catch (err) {
      alert('❌ Network error: ' + err.message);
    }
  };

  const openAdd = () => { 
    setShowForm(true); 
    setEditing(null); 
    setForm({ name: '', company: '', affiliateUrl: '', description: '', category: '', commission: '', trackingCode: '', isActive: true, order: 0, image: null }); 
  };
  
  const openEdit = (a) => { 
    setShowForm(true); 
    setEditing(a._id); 
    setForm({ 
      name: a.name || '', company: a.company || '', affiliateUrl: a.affiliateUrl || '', 
      description: a.description || '', category: a.category || '', commission: a.commission || '', 
      trackingCode: a.trackingCode || '', isActive: a.isActive !== false, order: a.order || 0, image: null 
    }); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('name', form.name);
    fd.append('affiliateUrl', form.affiliateUrl);
    if (form.company) fd.append('company', form.company);
    if (form.description) fd.append('description', form.description);
    if (form.category) fd.append('category', form.category);
    if (form.commission) fd.append('commission', form.commission);
    if (form.trackingCode) fd.append('trackingCode', form.trackingCode);
    fd.append('isActive', form.isActive);
    fd.append('order', String(form.order));
    if (form.image) fd.append('image', form.image);
    
    try {
      if (editing) await updateAffiliate(editing, fd); 
      else await createAffiliate(fd);
      load(); 
      setShowForm(false); 
      setEditing(null);
    } catch (err) { 
      alert(err.response?.data?.message || 'Error'); 
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this affiliate permanently?')) return;
    try { 
      await deleteAffiliate(id); 
      load(); 
      alert('✅ Affiliate deleted!');
    } catch (err) { 
      alert(err.response?.data?.message || 'Error'); 
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-500/30 border-t-emerald-500" />
        <p className="mt-4 text-sm text-[var(--credspy-muted)]">Loading affiliates…</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="bg-[var(--credspy-card)] p-8 rounded-2xl border border-[var(--credspy-border)]">
        <h1 className="text-3xl font-bold text-white mb-2">👥 Affiliate Management</h1>
        <p className="text-[var(--credspy-muted)]">Manage affiliates, approve earnings, track performance & convert to DSA</p>
      </div>

      {/* STATS */}
      {list.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[var(--credspy-card)] p-6 rounded-xl border border-[var(--credspy-border)]">
            <p className="text-sm text-[var(--credspy-muted)] mb-2">Total Affiliates</p>
            <p className="text-3xl font-bold text-white">{list.length}</p>
          </div>
          <div className="bg-[var(--credspy-card)] p-6 rounded-xl border border-[var(--credspy-border)]">
            <p className="text-sm text-[var(--credspy-muted)] mb-2">Total Clicks</p>
            <p className="text-3xl font-bold text-blue-400">
              {list.reduce((sum, a) => sum + (a.clicks || 0), 0)}
            </p>
          </div>
          <div className="bg-[var(--credspy-card)] p-6 rounded-xl border border-[var(--credspy-border)]">
            <p className="text-sm text-[var(--credspy-muted)] mb-2">Total Leads</p>
            <p className="text-3xl font-bold text-emerald-400">
              {list.reduce((sum, a) => sum + (a.leads || 0), 0)}
            </p>
          </div>
          <div className="bg-[var(--credspy-card)] p-6 rounded-xl border border-[var(--credspy-border)]">
            <p className="text-sm text-[var(--credspy-muted)] mb-2">Total Revenue</p>
            <p className="text-3xl font-bold text-indigo-400">
              ₹{list.reduce((sum, a) => sum + (a.totalEarnings || 0), 0).toLocaleString()}
            </p>
          </div>
        </div>
      )}

      {/* ADD BUTTON */}
      <div className="bg-[var(--credspy-card)] p-6 rounded-xl border border-[var(--credspy-border)]">
        <button 
          onClick={openAdd}
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl border border-emerald-500/50 transition-all duration-200"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add New Affiliate
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <div className="bg-[var(--credspy-card)] p-8 rounded-2xl border border-[var(--credspy-border)]">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-white">
              {editing ? 'Edit Affiliate' : 'Create Affiliate'}
            </h2>
            <button onClick={() => setShowForm(false)} className="text-[var(--credspy-muted)] hover:text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <input 
              placeholder="Full Name *" 
              value={form.name} 
              onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} 
              className="w-full p-4 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] text-white placeholder-[var(--credspy-muted)] focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all" 
              required 
            />
            <input 
              placeholder="Company" 
              value={form.company} 
              onChange={(e) => setForm(f => ({ ...f, company: e.target.value }))} 
              className="w-full p-4 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] text-white placeholder-[var(--credspy-muted)] focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all" 
            />
            <input 
              placeholder="Website URL *" 
              type="url"
              value={form.affiliateUrl} 
              onChange={(e) => setForm(f => ({ ...f, affiliateUrl: e.target.value }))} 
              className="w-full p-4 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] text-white placeholder-[var(--credspy-muted)] focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all lg:col-span-2" 
              required 
            />
            <textarea 
              placeholder="Description" 
              value={form.description} 
              onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))} 
              rows={3}
              className="w-full p-4 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] text-white placeholder-[var(--credspy-muted)] focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all resize-vertical lg:col-span-2" 
            />
            <div className="grid grid-cols-3 gap-4 lg:col-span-2">
              <input placeholder="Category" value={form.category} onChange={(e) => setForm(f => ({ ...f, category: e.target.value }))} className="p-4 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] text-white placeholder-[var(--credspy-muted)] focus:border-emerald-500" />
              <input placeholder="Commission %" value={form.commission} onChange={(e) => setForm(f => ({ ...f, commission: e.target.value }))} className="p-4 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] text-white placeholder-[var(--credspy-muted)] focus:border-emerald-500" />
              <input type="number" placeholder="Order" value={form.order} onChange={(e) => setForm(f => ({ ...f, order: Number(e.target.value) || 0 }))} className="p-4 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] text-white focus:border-emerald-500" />
            </div>
            <div className="lg:col-span-2 flex items-center gap-3 p-4 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50">
              <input type="checkbox" id="isActive" checked={form.isActive} onChange={(e) => setForm(f => ({ ...f, isActive: e.target.checked }))} className="w-5 h-5 text-emerald-500 rounded border-[var(--credspy-border)] focus:ring-emerald-500" />
              <label htmlFor="isActive" className="text-white cursor-pointer select-none">Active</label>
            </div>
            <input type="file" accept="image/*" onChange={(e) => setForm(f => ({ ...f, image: e.target.files?.[0] || null }))} className="lg:col-span-2 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-emerald-600 file:text-white hover:file:bg-emerald-700 file:transition-colors text-sm text-[var(--credspy-muted)]" />
            
            <div className="lg:col-span-2 flex gap-4 pt-4">
              <button type="submit" className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 px-6 rounded-xl border border-emerald-500/50 transition-all duration-200">
                {editing ? 'Update Affiliate' : 'Create Affiliate'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-4 px-6 rounded-xl border border-gray-600/50 transition-all duration-200">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TABLE */}
      {list.length > 0 && (
        <div className="bg-[var(--credspy-card)] rounded-2xl border border-[var(--credspy-border)] overflow-hidden">
          <div className="p-6 border-b border-[var(--credspy-border)]">
            <h2 className="text-xl font-semibold text-white">Affiliate List ({list.length})</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[var(--credspy-surface)]/50 border-b border-[var(--credspy-border)]">
                  <th className="p-4 text-left text-white font-semibold text-sm uppercase tracking-wide">Name</th>
                  <th className="p-4 text-left text-white font-semibold text-sm uppercase tracking-wide">ID</th>
                  <th className="p-4 text-left text-white font-semibold text-sm uppercase tracking-wide">Status</th>
                  <th className="p-4 text-left text-white font-semibold text-sm uppercase tracking-wide">DSA</th>
                  <th className="p-4 text-left text-white font-semibold text-sm uppercase tracking-wide">Clicks</th>
                  <th className="p-4 text-left text-white font-semibold text-sm uppercase tracking-wide">Leads</th>
                  <th className="p-4 text-left text-white font-semibold text-sm uppercase tracking-wide">Earnings</th>
                  <th className="p-4 text-left text-white font-semibold text-sm uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.map((a) => (
                  <tr key={a._id} className="border-b border-[var(--credspy-border)]/50 hover:bg-[var(--credspy-surface)]/50 transition-colors">
                    <td className="p-4 font-medium text-white">{a.name}</td>
                    <td className="p-4 font-mono text-emerald-400 text-sm">{a.affiliateId || 'N/A'}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        a.isActive 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
                      }`}>
                        {a.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        a.dsaActive 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                      }`}>
                        {a.dsaActive ? 'DSA Active' : 'Make DSA'}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-blue-400">{a.clicks || 0}</td>
                    <td className="p-4 font-bold text-emerald-400">{a.leads || 0}</td>
                    <td className="p-4 font-bold text-indigo-400">₹{(a.totalEarnings || 0).toLocaleString()}</td>
                    <td className="p-4">
                      <div className="flex gap-2 flex-wrap">
                        {!a.dsaActive && (
                          <button 
                            onClick={() => makeDSA(a._id)} 
                            className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs rounded-lg font-medium transition-colors"
                          >
                            Make DSA
                          </button>
                        )}
                        <button 
                          onClick={() => approveAffiliate(a._id)}
                          className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white text-xs rounded-lg font-medium transition-colors"
                        >
                          Approve
                        </button>
                        <button 
                          onClick={() => openEdit(a)} 
                          className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-lg font-medium transition-colors"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(a._id)} 
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded-lg font-medium transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && list.length === 0 && (
        <div className="text-center py-16 border-2 border-dashed border-[var(--credspy-border)] rounded-2xl bg-[var(--credspy-surface)]/50">
          <svg className="w-20 h-20 mx-auto mb-6 text-[var(--credspy-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <h3 className="text-2xl font-bold text-white mb-2">No Affiliates</h3>
          <p className="text-[var(--credspy-muted)] mb-6">Add your first affiliate to get started</p>
          <button onClick={openAdd} className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-3 rounded-xl border border-emerald-500/50 transition-all">
            Add First Affiliate
          </button>
        </div>
      )}
    </div>
  );
}
