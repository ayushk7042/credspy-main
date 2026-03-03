// import { useState, useEffect } from 'react';
// import { getLeadsStats, getLeadsDashboard, updateLeadStatus, getDSAStats } from '../../api';

// export default function AdminLeads() {
//   const [stats, setStats] = useState({});
//   const [leads, setLeads] = useState([]);
//    const [dsas, setDsas] = useState([]); 
//   const [loading, setLoading] = useState(true);
//   const [days, setDays] = useState(30);

//   useEffect(() => {
//     loadData();
//   }, [days]);

//   const loadData = async () => {
//     setLoading(true);
//     try {
//       const [statsRes, leadsRes, dsaRes] = await Promise.all([
//         getLeadsStats({ days }),
//         getLeadsDashboard(),
//         getDSAStats() 
//       ]);
//       setStats(statsRes.data);
//       setLeads(leadsRes.data.recentLeads || []);
//        setDsas(dsaRes.data.dsas || []);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleStatusChange = async (leadId, status) => {
//     try {
//       await updateLeadStatus(leadId, status);
//       loadData(); // Refresh
//       alert('Status updated!');
//     } catch (err) {
//       alert('Error updating status');
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex flex-col items-center justify-center py-24">
//         <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-500/30 border-t-emerald-500" />
//         <p className="mt-4 text-sm text-[var(--credspy-muted)]">Loading leads…</p>
//       </div>
//     );
//   }

//   return (





//  <div className="space-y-8">
//       <div>
//         <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">💎 Lead Management</h1>
//         <p className="mt-1 text-sm text-[var(--credspy-muted)]">High-value credit card leads → DSA assignment → ₹800/lead revenue</p>
//       </div>

//       {/* 👈 NEW REVENUE CARDS */}
//       <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
//         <div className="card-glass p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 border-emerald-500/30">
//           <p className="text-sm text-emerald-300">Today Leads</p>
//           <p className="text-3xl font-black text-emerald-400">{stats.todayLeads || 0}</p>
//         </div>
//         <div className="card-glass p-6 rounded-2xl">
//           <p className="text-sm text-[var(--credspy-muted)]">Total</p>
//           <p className="text-3xl font-bold text-white">{stats.totalLeads || 0}</p>
//         </div>
//         <div className="card-glass p-6 rounded-2xl bg-gradient-to-br from-indigo-500/10 border-indigo-500/30">
//           <p className="text-sm text-indigo-300">Est. Revenue</p>
//           <p className="text-3xl font-black text-indigo-400">
//             ₹{((stats.todayLeads || 0) * 800).toLocaleString()}
//           </p>
//         </div>
//         <div className="card-glass p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 border-amber-500/30">
//           <p className="text-sm text-amber-300">Active DSAs</p>
//           <p className="text-3xl font-black text-amber-400">{dsas.length}</p>
//         </div>
//         <div className="card-glass p-6 rounded-2xl">
//           <label className="text-sm text-[var(--credspy-muted)]">Period:</label>
//           <select value={days} onChange={(e) => setDays(Number(e.target.value))} className="mt-1 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-3 py-1.5 text-white">
//             <option value={7}>7 days</option>
//             <option value={30}>30 days</option>
//             <option value={90}>90 days</option>
//           </select>
//         </div>
//       </div>

//       {/* 👈 NEW DSA PERFORMANCE TABLE */}
//       {dsas.length > 0 && (
//         <div className="card-glass rounded-2xl border border-[var(--credspy-border)] p-6">
//           <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
//             🤝 DSA Team Performance
//             <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">
//               {dsas.length} Active
//             </span>
//           </h2>
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm">
//               <thead>
//                 <tr className="border-b border-white/10">
//                   <th className="p-4 text-left font-semibold text-white">DSA</th>
//                   <th className="p-4 text-left font-semibold text-white">City</th>
//                   <th className="p-4 text-left font-semibold text-white">Leads</th>
//                   <th className="p-4 text-left font-semibold text-white">Revenue</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {dsas.slice(0, 8).map((dsa) => (
//                   <tr key={dsa._id} className="border-b border-white/5 hover:bg-white/5">
//                     <td className="p-4 font-medium text-white">{dsa.name}</td>
//                     <td className="p-4 text-amber-400">{dsa.city}</td>
//                     <td className="p-4 text-emerald-400 font-bold">{dsa.leadsCount}</td>
//                     <td className="p-4 text-emerald-400 font-bold">
//                       ₹{(dsa.leadsCount * 800).toLocaleString()}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       {/* Lead Sources - Same rakh */}
//       {stats.stats?.length > 0 && (
//         <div className="card-glass rounded-2xl border border-[var(--credspy-border)] p-6">
//           <h2 className="text-lg font-semibold text-white mb-4">📊 Lead Sources</h2>
//           <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
//             {stats.stats.slice(0, 8).map((source, i) => (
//               <div key={i} className="p-4 rounded-xl bg-[var(--credspy-surface)]/50">
//                 <div className="flex items-center justify-between">
//                   <span className="text-sm font-medium text-[var(--credspy-text)] capitalize">{source._id}</span>
//                   <span className="font-bold text-emerald-400">{source.count}</span>
//                 </div>
//                 <p className="text-xs text-indigo-400">₹{source.revenue}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* 👈 RECENT LEADS TABLE - DSA COLUMN FIXED */}
//       <div className="card-glass rounded-2xl border border-[var(--credspy-border)] overflow-x-auto">
//         <h2 className="p-4 font-semibold text-white border-b border-[var(--credspy-border)]">
//           Recent Leads ({leads.length})
//         </h2>
//         <table className="w-full text-left text-sm">
//           <thead>
//             <tr className="border-b border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50">
//               <th className="p-4 text-white">Name</th>
//               <th className="p-4 text-white">PAN</th>
//               <th className="p-4 text-[var(--credspy-muted)]">Income</th>
//               <th className="p-4 text-[var(--credspy-muted)]">Card</th>
//               <th className="p-4 text-[var(--credspy-muted)]">DSA</th>        {/* 👈 FIXED */}
//               <th className="p-4 text-[var(--credspy-muted)]">Status</th>
//               <th className="p-4 text-[var(--credspy-muted)]">Date</th>
//             </tr>
//           </thead>
//           <tbody>
//             {leads.map((lead) => (
//               <tr key={lead._id} className="border-b border-[var(--credspy-border)] hover:bg-[var(--credspy-surface)]/30">
//                 <td className="p-4 font-medium text-[var(--credspy-text)]">{lead.name}</td>
//                 <td className="p-4">****{lead.pan?.slice(-4)}</td>
//                 <td className="p-4 text-[var(--credspy-muted)]">
//                   ₹{(lead.income/100000).toFixed(1)}L
//                 </td>
//                 <td className="p-4 text-[var(--credspy-muted)]">{lead.cardTitle || lead.cardId?.title}</td>
//                 <td className="p-4">
//                   <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                     lead.dsaName 
//                       ? 'bg-emerald-500/20 text-emerald-400' 
//                       : 'bg-gray-500/20 text-gray-400'
//                   }`}>
//                     {lead.dsaName || 'Pending'}
//                   </span>
//                 </td>
//                 <td className="p-4">
//                   <select 
//                     value={lead.status || 'new'} 
//                     onChange={(e) => handleStatusChange(lead._id, e.target.value)}
//                     className="rounded-lg border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-2 py-1 text-xs"
//                   >
//                     <option value="new">New</option>
//                     <option value="assigned">Assigned</option>
//                     <option value="contacted">Contacted</option>
//                     <option value="approved">Approved</option>
//                     <option value="rejected">Rejected</option>
//                   </select>
//                 </td>
//                 <td className="p-4 text-xs text-[var(--credspy-muted)]">
//                   {new Date(lead.createdAt).toLocaleString()}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//         {leads.length === 0 && (
//           <div className="py-16 text-center text-[var(--credspy-muted)]">
//             🎯 No leads yet. Test form → Leads + DSA assignment appears here instantly!
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }





import { useState, useEffect } from 'react';
import { getLeadsStats, getLeadsDashboard, updateLeadStatus, getDSAStats } from '../../api';

export default function AdminLeads() {
  const [stats, setStats] = useState({});
  const [leads, setLeads] = useState([]);
  const [dsas, setDsas] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState(30);

  useEffect(() => { loadData(); }, [days]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsRes, leadsRes, dsaRes] = await Promise.all([
        getLeadsStats({ days }),
        getLeadsDashboard(),
        getDSAStats() 
      ]);
      setStats(statsRes.data);
      setLeads(leadsRes.data.recentLeads || []);
      setDsas(dsaRes.data.dsas || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (leadId, status) => {
    try {
      await updateLeadStatus(leadId, status);
      loadData();
      alert('✅ Status updated!');
    } catch (err) {
      alert('❌ Error updating status');
    }
  };


// 🔥 NEW FUNCTION - loadData ke BAAD ye add karo:
const assignDSA = async (leadId, dsaName) => {
  if (!dsaName) return;
  
  try {
    const response = await fetch(`/api/leads/${leadId}/assign-dsa`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ dsaName })
    });
    
    if (response.ok) {
      alert('✅ DSA assigned!');
      loadData();  // Refresh table
    } else {
      alert('❌ Error assigning DSA');
    }
  } catch (err) {
    alert('❌ Network error');
  }
};




  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-500/30 border-t-emerald-500" />
        <p className="mt-4 text-sm text-[var(--credspy-muted)]">Loading leads…</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">💎 Lead Management</h1>
        <p className="text-sm text-[var(--credspy-muted)]">High-value leads → Auto DSA → ₹800/lead revenue</p>
      </div>

      {/* REVENUE CARDS */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="card-glass p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 border-emerald-500/30">
          <p className="text-sm text-emerald-300">📈 Today</p>
          <p className="text-3xl font-black text-emerald-400">{stats.todayLeads || 0}</p>
        </div>
        <div className="card-glass p-6 rounded-2xl">
          <p className="text-sm text-[var(--credspy-muted)]">💎 Total</p>
          <p className="text-3xl font-bold text-white">{stats.totalLeads || 0}</p>
        </div>
        <div className="card-glass p-6 rounded-2xl bg-gradient-to-br from-indigo-500/10 border-indigo-500/30">
          <p className="text-sm text-indigo-300">💰 Revenue</p>
          <p className="text-3xl font-black text-indigo-400">₹{((stats.todayLeads || 0) * 800).toLocaleString()}</p>
        </div>
        <div className="card-glass p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 border-amber-500/30">
          <p className="text-sm text-amber-300">👥 DSAs</p>
          <p className="text-3xl font-black text-amber-400">{dsas.length}</p>
        </div>
        <div className="card-glass p-6 rounded-2xl">
          <label className="text-sm text-[var(--credspy-muted)]">Period:</label>
          <select value={days} onChange={(e) => setDays(Number(e.target.value))} className="mt-1 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-3 py-1.5 text-white">
            <option value={7}>7 days</option>
            <option value={30}>30 days</option>
            <option value={90}>90 days</option>
          </select>
        </div>
      </div>

      {/* 🔥 RECENT LEADS - PHONE + EMAIL + DSA */}
      {/* <div className="card-glass rounded-2xl border border-[var(--credspy-border)] overflow-x-auto">
        <h2 className="p-4 font-semibold text-white border-b border-[var(--credspy-border)]">
          📋 Recent Leads ({leads.length})
        </h2>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50">
              <th className="p-4 text-white">Name</th>
              <th className="p-4 text-white w-32">Phone</th>
              <th className="p-4 text-white w-44">Email</th>
              <th className="p-4 text-[var(--credspy-muted)] w-32">PAN</th>
              <th className="p-4 text-[var(--credspy-muted)]">Income</th>
              <th className="p-4 text-[var(--credspy-muted)]">Card</th>
              <th className="p-4 text-[var(--credspy-muted)]">DSA</th>
              <th className="p-4 text-[var(--credspy-muted)] w-32">Status</th>
              <th className="p-4 text-[var(--credspy-muted)] w-40">Date</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead._id} className="border-b border-[var(--credspy-border)] hover:bg-[var(--credspy-surface)]/30">
                <td className="p-4 font-medium text-[var(--credspy-text)]">{lead.name}</td>
                <td className="p-4 font-mono text-sm">{lead.phone || 'N/A'}</td>
                <td className="p-4 text-sm max-w-[180px] truncate" title={lead.email}>{lead.email || 'N/A'}</td>
                <td className="p-4">****{lead.pan?.slice(-4)}</td>
                <td className="p-4 text-[var(--credspy-muted)]">₹{(lead.income/100000).toFixed(1)}L</td>
                <td className="p-4 text-[var(--credspy-muted)]">{lead.cardTitle || lead.cardId?.title}</td>
              




<td className="p-4">
  <span className={`px-3 py-1 rounded-full text-xs font-medium block ${
    lead.dsaName 
      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
      : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
  }`}>
    {lead.dsaName || '👤 No DSA Assigned'}
  </span>
  {lead.affiliateId && lead.dsaName && (
    <div className="text-xs mt-1 opacity-75 text-orange-400">
      via Affiliate
    </div>
  )}
</td>


                <td className="p-4">
                  <select 
                    value={lead.status || 'new'} 
                    onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                    className="rounded-lg border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-2 py-1 text-xs"
                  >
                    <option value="new">New</option>
                    <option value="assigned">Assigned</option>
                    <option value="contacted">Contacted</option>
                    <option value="approved">Approved ✓</option>
                    <option value="rejected">Rejected ✗</option>
                  </select>
                </td>
                <td className="p-4 text-xs text-[var(--credspy-muted)]">
                  {new Date(lead.createdAt).toLocaleString('en-IN')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {leads.length === 0 && (
          <div className="py-16 text-center text-[var(--credspy-muted)]">
            🎯 No leads yet. Test form → Phone/Email/DSA auto appears instantly!
          </div>
        )}
      </div> */}

{/* TABLE - FULL REPLACE */}
<div className="card-glass rounded-2xl border border-[var(--credspy-border)] overflow-x-auto">
  <h2 className="p-4 font-semibold text-white border-b border-[var(--credspy-border)]">
    📋 Recent Leads ({leads.length})
  </h2>
  <table className="w-full text-left text-sm">
    <thead>
      <tr className="border-b border-[var(--credspy-border)] bg-[var(--credspy-surface)]/50">
        <th className="p-4 text-white">Name</th>
        <th className="p-4 text-white w-32">Phone</th>
        <th className="p-4 text-white w-44">Email</th>
        <th className="p-4 text-[var(--credspy-muted)] w-32">PAN</th>
        <th className="p-4 text-[var(--credspy-muted)]">Income</th>
        <th className="p-4 text-[var(--credspy-muted)]">Card</th>
        <th className="p-4 text-white font-semibold">DSA</th>  {/* Updated header */}
        <th className="p-4 text-[var(--credspy-muted)] w-32">Status</th>
        <th className="p-4 text-[var(--credspy-muted)] w-40">Date</th>
      </tr>
    </thead>
    <tbody>
      {leads.map((lead) => (
        <tr key={lead._id} className="border-b border-[var(--credspy-border)] hover:bg-[var(--credspy-surface)]/30">
          <td className="p-4 font-medium text-[var(--credspy-text)]">{lead.name}</td>
          <td className="p-4 font-mono text-sm">{lead.phone || 'N/A'}</td>
          <td className="p-4 text-sm max-w-[180px] truncate" title={lead.email}>{lead.email || 'N/A'}</td>
          <td className="p-4">****{lead.pan?.slice(-4)}</td>
          <td className="p-4 text-[var(--credspy-muted)]">₹{(lead.income/100000).toFixed(1)}L</td>
          <td className="p-4 text-[var(--credspy-muted)]">{lead.cardTitle || lead.cardId?.title}</td>
          
          {/* 🔥 NEW DSA SELECTOR */}
          <td className="p-4">
            <select 
              value={lead.dsaName || ''}
              onChange={(e) => assignDSA(lead._id, e.target.value)}
              className="w-full max-w-[220px] px-3 py-2 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] text-white text-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
            >
              <option value="">👤 Assign DSA</option>
              {dsas.map((dsa) => (
                <option key={dsa._id} value={`${dsa.name} (${dsa.company || 'DSA'})`}>
                  {dsa.name} ({dsa.company || 'DSA'})
                </option>
              ))}
            </select>

            {/* Affiliate info */}
            {lead.affiliateId && !lead.dsaName && (
              <div className="text-xs mt-1 text-orange-400 bg-orange-500/10 px-2 py-1 rounded-full">
                🎯 From Affiliate
              </div>
            )}
            
            {/* Current assignment */}
            {lead.dsaName && (
              <div className="text-xs mt-2 text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full font-medium">
                ✅ {lead.dsaName}
              </div>
            )}
          </td>

          <td className="p-4">
            <select 
              value={lead.status || 'new'} 
              onChange={(e) => handleStatusChange(lead._id, e.target.value)}
              className="rounded-lg border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-2 py-1 text-xs"
            >
              <option value="new">New</option>
              <option value="assigned">Assigned</option>
              <option value="contacted">Contacted</option>
              <option value="approved">Approved ✓</option>
              <option value="rejected">Rejected ✗</option>
            </select>
          </td>
          <td className="p-4 text-xs text-[var(--credspy-muted)]">
            {new Date(lead.createdAt).toLocaleString('en-IN')}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>




    </div>
  );
}
