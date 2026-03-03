import { useState, useEffect } from 'react';
import { getDSAStats } from '../../../api'; // We'll add this to api/index.js later if needed
import { Trash2, Edit, AlertCircle, TrendingUp, CheckCircle, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DSAManagement() {
    const [dsas, setDsas] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDSAData();
    }, []);

    const fetchDSAData = async () => {
        try {
            // Temporary token handling (use your auth context)
            const token = localStorage.getItem('token');
            const res = await fetch('/api/leads/dsas', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            setDsas(data.dsas || []);
            setStats({
                totalDSAs: data.totalDSAs || 0,
                activeLeadsToday: data.activeLeadsToday || 0,
                totalRevenue: data.totalRevenue || 0
            });
        } catch (error) {
            console.error("Failed to fetch DSA data", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-fuchsia-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">DSA Management</h1>
                <p className="mt-1 text-[var(--credspy-muted)]">Manage Direct Selling Agents and track performance</p>
            </div>

            {/* Stats Summary */}
            {stats && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="card-glass p-6 rounded-2xl border border-[var(--credspy-border)] flex items-center gap-4">
                        <div className="bg-fuchsia-500/20 p-4 rounded-xl text-fuchsia-400">
                            <CheckCircle className="w-8 h-8" />
                        </div>
                        <div>
                            <p className="text-sm text-[var(--credspy-muted)]">Total Active DSAs</p>
                            <h3 className="text-3xl font-bold text-white">{stats.totalDSAs}</h3>
                        </div>
                    </div>

                    <div className="card-glass p-6 rounded-2xl border border-[var(--credspy-border)] flex items-center gap-4">
                        <div className="bg-blue-500/20 p-4 rounded-xl text-blue-400">
                            <TrendingUp className="w-8 h-8" />
                        </div>
                        <div>
                            <p className="text-sm text-[var(--credspy-muted)]">Active Leads (Today)</p>
                            <h3 className="text-3xl font-bold text-white">{stats.activeLeadsToday}</h3>
                        </div>
                    </div>

                    <div className="card-glass p-6 rounded-2xl border border-[var(--credspy-border)] flex items-center gap-4">
                        <div className="bg-emerald-500/20 p-4 rounded-xl text-emerald-400">
                            <span className="text-2xl font-black">₹</span>
                        </div>
                        <div>
                            <p className="text-sm text-[var(--credspy-muted)]">Est. DSA Revenue</p>
                            <h3 className="text-3xl font-bold text-white">₹{stats.totalRevenue.toLocaleString()}</h3>
                        </div>
                    </div>
                </div>
            )}

            {/* DSA Table */}
            <div className="card-glass rounded-2xl border border-[var(--credspy-border)] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-[var(--credspy-surface)]/50 text-[var(--credspy-muted)] border-b border-[var(--credspy-border)]">
                            <tr>
                                <th className="px-6 py-4 font-medium">DSA Name</th>
                                <th className="px-6 py-4 font-medium">Contact</th>
                                <th className="px-6 py-4 font-medium">City / Level</th>
                                <th className="px-6 py-4 font-medium text-center">Assigned Leads</th>
                                <th className="px-6 py-4 font-medium text-center">Conversions</th>
                                <th className="px-6 py-4 font-medium text-right">Commission Rate</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--credspy-border)]/50">
                            {dsas.map((dsa) => (
                                <tr key={dsa._id} className="hover:bg-[var(--credspy-surface)]/30 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-semibold text-[var(--credspy-text)]">{dsa.name}</div>
                                        <div className="text-xs text-[var(--credspy-muted)] mt-1">{dsa.status}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-[var(--credspy-text)]">{dsa.phone}</div>
                                        <div className="text-xs text-[var(--credspy-muted)]">{dsa.email || 'No email'}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="inline-block px-2 py-1 bg-slate-800 rounded text-slate-300 text-xs mr-2">{dsa.city}</span>
                                        <span className={`inline-block px-2 py-1 rounded text-xs font-semibold
                      ${dsa.level === 'senior' ? 'bg-amber-500/20 text-amber-500' :
                                                dsa.level === 'mid' ? 'bg-blue-500/20 text-blue-500' :
                                                    'bg-slate-500/20 text-slate-400'}`}>
                                            {dsa.level?.toUpperCase() || 'JUNIOR'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center font-bold text-emerald-400 text-lg">
                                        {dsa.leadsCount}
                                    </td>
                                    <td className="px-6 py-4 text-center font-bold text-blue-400 text-lg">
                                        {dsa.conversions || 0}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="font-semibold text-amber-400">₹{dsa.commissionRate || 1500}</span>
                                        <span className="text-xs text-[var(--credspy-muted)] block">/ apprv</span>
                                    </td>
                                </tr>
                            ))}

                            {dsas.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-[var(--credspy-muted)]">
                                        <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                        <p className="text-lg">No DSAs Found</p>
                                        <p className="text-sm mt-2">When affiliates apply for DSA status, they will appear here.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
