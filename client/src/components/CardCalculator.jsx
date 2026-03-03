import React, { useState } from 'react';

const CardCalculator = ({ card }) => {
    const [spends, setSpends] = useState({
        dining: 5000,
        travel: 10000,
        shopping: 8000,
        groceries: 6000,
        other: 15000
    });

    const totalSpend = Object.values(spends).reduce((a, b) => a + b, 0);

    // Simplified calculation logic based on typical rewards
    // If actual calculation requires the backend `/api/auth/greatcards/calculate`, we can trigger it here
    // For now, doing a lively frontend estimation
    const estimatedPoints = Math.floor(totalSpend * 0.02 * (card.rewardMultiplier || 1));
    const estimatedValue = Math.floor(estimatedPoints * 0.25); // assuming 1 point = 0.25 INR

    const updateSpend = (category, value) => {
        setSpends(prev => ({ ...prev, [category]: parseInt(value) || 0 }));
    };

    return (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 sm:p-10 mb-8">
            <div className="flex flex-col md:flex-row gap-10 items-center">

                {/* Sliders Container */}
                <div className="w-full md:w-3/5 space-y-6">
                    <h3 className="text-2xl font-bold text-slate-900 mb-6 font-poppins">Rewards Calculator</h3>

                    {[
                        { id: 'dining', label: 'Dining & Entertainment', color: 'bg-rose-500' },
                        { id: 'travel', label: 'Travel & Flights', color: 'bg-sky-500' },
                        { id: 'shopping', label: 'Online Shopping', color: 'bg-amber-500' },
                        { id: 'groceries', label: 'Groceries & Utilities', color: 'bg-emerald-500' },
                        { id: 'other', label: 'Other Spends', color: 'bg-slate-500' }
                    ].map(cat => (
                        <div key={cat.id} className="space-y-3">
                            <div className="flex justify-between items-center text-sm font-medium">
                                <span className="text-slate-700">{cat.label}</span>
                                <span className="text-slate-900 bg-slate-100 px-3 py-1 rounded-lg">₹ {spends[cat.id].toLocaleString()}</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="100000"
                                step="1000"
                                value={spends[cat.id]}
                                onChange={(e) => updateSpend(cat.id, e.target.value)}
                                className={`w-full h-2 rounded-lg appearance-none cursor-pointer bg-slate-200 accent-${cat.color.replace('bg-', '')}`}
                                style={{ accentColor: cat.color === 'bg-rose-500' ? '#f43f5e' : cat.color === 'bg-sky-500' ? '#0ea5e9' : cat.color === 'bg-amber-500' ? '#f59e0b' : cat.color === 'bg-emerald-500' ? '#10b981' : '#64748b' }}
                            />
                        </div>
                    ))}
                </div>

                {/* Results Container */}
                <div className="w-full md:w-2/5 flex flex-col items-center justify-center p-8 bg-slate-900 rounded-3xl shadow-inner relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/20 rounded-full blur-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-sky-500/20 rounded-full blur-2xl"></div>

                    <h4 className="text-slate-400 font-medium mb-2 relative z-10 text-center uppercase tracking-wider text-sm">Estimated Monthly Spend</h4>
                    <p className="text-3xl font-bold text-white mb-8 relative z-10">₹ {totalSpend.toLocaleString()}</p>

                    <div className="w-full h-px bg-slate-700/50 mb-8 relative z-10"></div>

                    <h4 className="text-amber-400 font-medium mb-2 relative z-10 text-center">Reward Points Earned</h4>
                    <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500 mb-4 relative z-10 flex items-center gap-2">
                        {estimatedPoints.toLocaleString()} <span className="text-xl text-amber-500/50">Pts</span>
                    </p>

                    <div className="mt-4 inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 rounded-full relative z-10">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span className="text-emerald-400 font-semibold text-sm">Value: ₹ {estimatedValue.toLocaleString()} / month</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default CardCalculator;
