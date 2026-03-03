import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Zap, Phone, Lock, User, Briefcase, Mail, MapPin } from 'lucide-react';

const LeadModal = ({ isOpen, onClose, card }) => {
    const [step, setStep] = useState(1); // 1: Phone, 2: OTP, 3: Details, 4: Success
    const [loading, setLoading] = useState(false);
    const [otpTimer, setOtpTimer] = useState(60);
    const [errorMsg, setErrorMsg] = useState('');

    const [formData, setFormData] = useState({
        phone: '',
        otp: '',
        name: '',
        email: '',
        pan: '',
        income: '',
        empStatus: 'salaried',
        pincode: ''
    });

    useEffect(() => {
        let timer;
        if (step === 2 && otpTimer > 0) {
            timer = setInterval(() => setOtpTimer(p => p - 1), 1000);
        }
        return () => clearInterval(timer);
    }, [step, otpTimer]);

    // Cleanup when modal closes
    useEffect(() => {
        if (!isOpen) {
            setStep(1);
            setOtpTimer(60);
            setErrorMsg('');
            setFormData({ phone: '', otp: '', name: '', email: '', pan: '', income: '', empStatus: 'salaried', pincode: '' });
        }
    }, [isOpen]);

    const [devOtp, setDevOtp] = useState('');

    const handleSendOtp = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        setDevOtp('');
        if (formData.phone.length !== 10) {
            setErrorMsg("Enter a valid 10-digit mobile number.");
            return;
        }
        setLoading(true);
        try {
            const res = await fetch('/api/leads/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: formData.phone })
            });
            const data = await res.json();
            if (data.success) {
                setStep(2);
                setOtpTimer(60);
                if (data.devOtp) {
                    setDevOtp(data.devOtp); // Capture dev OTP for testing
                }
            } else {
                setErrorMsg(data.error || 'Failed to send OTP.');
            }
        } catch (err) {
            setErrorMsg("Network error.");
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        if (formData.otp.length !== 6) {
            setErrorMsg("Enter valid 6-digit OTP.");
            return;
        }
        setLoading(true);
        try {
            const res = await fetch('/api/leads/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: formData.phone, otp: formData.otp })
            });
            const data = await res.json();
            if (data.success) {
                setStep(3);
            } else {
                setErrorMsg(data.error || 'Invalid OTP.');
            }
        } catch (err) {
            setErrorMsg("Network error.");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmitLead = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        setLoading(true);
        try {
            const leadPayload = {
                ...formData,
                income: Number(formData.income),
                cardId: card?._id,
                cardTitle: card?.title,
                city: formData.pincode // Simple mapping for now
            };

            const response = await fetch('/api/leads/capture', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(leadPayload)
            });

            const data = await response.json();
            if (data.success) {
                setStep(4);
                // Trigger Affiliate Redirection in background if possible
                if (card?.applyLink) {
                    setTimeout(() => {
                        window.open(card.applyLink, '_blank');
                    }, 3000);
                }
            } else {
                setErrorMsg(data.error || 'Failed to submit application.');
            }
        } catch (error) {
            setErrorMsg('Network error, please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 z-10 p-2 bg-slate-100 rounded-full transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    {/* Step 4: Success View */}
                    {step === 4 ? (
                        <div className="p-10 text-center flex flex-col items-center justify-center min-h-[400px]">
                            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                                    <ShieldCheck className="w-12 h-12 text-emerald-500" />
                                </motion.div>
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-2 font-poppins">Application Received!</h3>
                            <p className="text-slate-600 mb-8 max-w-sm">
                                Your application for the <span className="font-semibold text-slate-800">{card?.title}</span> is complete.
                                {card?.applyLink ? " Redirecting you to the bank..." : " A banking expert will contact you shortly."}
                            </p>
                            <button onClick={onClose} className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-4 rounded-xl transition-colors shadow-lg hover:shadow-xl">
                                Close & Continue
                            </button>
                        </div>
                    ) : (
                        <>
                            {/* Header (Steps 1-3) */}
                            <div className="bg-slate-900 p-8 text-center relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/20 rounded-full blur-2xl"></div>
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-sky-500/20 rounded-full blur-2xl"></div>
                                <div className="relative z-10 flex flex-col items-center">
                                    <h3 className="text-2xl font-bold text-white mb-2 flex items-center justify-center gap-2 font-poppins">
                                        <Zap className="w-6 h-6 text-amber-400" /> Fast-Track Apply
                                    </h3>
                                    <p className="text-slate-300 text-sm mb-4">
                                        {card?.title || 'Premium Credit Card'}
                                    </p>

                                    {/* Progress Bar */}
                                    <div className="w-full max-w-xs bg-slate-800 h-2 rounded-full overflow-hidden">
                                        <motion.div
                                            className="bg-amber-400 h-full"
                                            initial={{ width: '0%' }}
                                            animate={{ width: `${(step / 3) * 100}%` }}
                                        />
                                    </div>
                                    <div className="w-full max-w-xs flex justify-between text-[10px] text-slate-400 mt-2 uppercase tracking-wide font-semibold">
                                        <span className={step >= 1 ? "text-amber-400" : ""}>Phone</span>
                                        <span className={step >= 2 ? "text-amber-400" : ""}>OTP verify</span>
                                        <span className={step >= 3 ? "text-amber-400" : ""}>Details</span>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8">
                                {errorMsg && (
                                    <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-600 border border-red-100 text-sm text-center">
                                        {errorMsg}
                                    </div>
                                )}

                                {/* Step 1: Phone */}
                                {step === 1 && (
                                    <motion.form initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} onSubmit={handleSendOtp} className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-2">Mobile Number</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                    <span className="text-slate-500 font-medium">+91</span>
                                                </div>
                                                <input
                                                    type="tel"
                                                    required
                                                    autoFocus
                                                    maxLength="10"
                                                    value={formData.phone}
                                                    onChange={e => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                                                    className="w-full pl-14 pr-4 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all outline-none bg-slate-50 text-lg font-medium tracking-wide"
                                                    placeholder="98765 43210"
                                                />
                                            </div>
                                            <p className="mt-3 text-xs text-slate-500 flex items-center gap-1.5">
                                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Auto-linked with Bank verification
                                            </p>
                                        </div>
                                        <button disabled={loading || formData.phone.length !== 10} type="submit" className="w-full bg-slate-900 disabled:bg-slate-300 disabled:text-slate-500 text-white font-semibold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl flex justify-center items-center">
                                            {loading ? <span className="animate-pulse">Sending OTP...</span> : 'Get OTP Securely'}
                                        </button>
                                    </motion.form>
                                )}

                                {/* Step 2: OTP */}
                                {step === 2 && (
                                    <motion.form initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} onSubmit={handleVerifyOtp} className="space-y-6 text-center">
                                        <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 flex flex-col items-center">
                                            <Lock className="w-6 h-6 text-blue-500 mb-2" />
                                            <p className="text-sm text-slate-600">Enter the 6-digit code sent to<br /><span className="font-bold text-slate-900">+91 {formData.phone}</span></p>
                                            {devOtp && (
                                                <div className="mt-3 bg-amber-100 text-amber-800 text-xs px-3 py-1.5 rounded-md border border-amber-200 font-mono font-bold tracking-widest">
                                                    TEST OTP: {devOtp}
                                                </div>
                                            )}
                                            <button type="button" onClick={() => setStep(1)} className="text-xs text-blue-600 font-medium mt-1 hover:underline">Edit Number</button>
                                        </div>

                                        <input
                                            type="text"
                                            required
                                            autoFocus
                                            maxLength="6"
                                            value={formData.otp}
                                            onChange={e => setFormData({ ...formData, otp: e.target.value.replace(/\D/g, '') })}
                                            className="w-full text-center tracking-[0.5em] text-2xl font-bold px-4 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all outline-none bg-slate-50"
                                            placeholder="------"
                                        />

                                        <div className="flex justify-between items-center text-sm px-1">
                                            <span className="text-slate-500">Wait {otpTimer}s</span>
                                            <button
                                                type="button"
                                                disabled={otpTimer > 0 || loading}
                                                onClick={handleSendOtp}
                                                className={`font-semibold ${otpTimer > 0 ? 'text-slate-400' : 'text-blue-600 hover:text-blue-700'}`}
                                            >
                                                Resend Code
                                            </button>
                                        </div>

                                        <button disabled={loading || formData.otp.length !== 6} type="submit" className="w-full bg-slate-900 disabled:bg-slate-300 text-white font-semibold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl flex justify-center items-center">
                                            {loading ? <span className="animate-pulse">Verifying...</span> : 'Verify Code'}
                                        </button>
                                    </motion.form>
                                )}

                                {/* Step 3: Form Details */}
                                {step === 3 && (
                                    <motion.form initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} onSubmit={handleSubmitLead} className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">Full Name</label>
                                                <div className="relative">
                                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                                    <input required type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-900 focus:outline-none" placeholder="As per PAN" />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">PAN</label>
                                                <input required type="text" maxLength="10" value={formData.pan} onChange={e => setFormData({ ...formData, pan: e.target.value.toUpperCase() })} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-900 focus:outline-none uppercase" placeholder="ABCDE1234F" />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">Pincode</label>
                                                <div className="relative">
                                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                                    <input required type="text" maxLength="6" value={formData.pincode} onChange={e => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '') })} className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-900 focus:outline-none" placeholder="110001" />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">Email (Optional)</label>
                                                <div className="relative">
                                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                                    <input type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-900 focus:outline-none" placeholder="a@b.com" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">Emp. Status</label>
                                                <select required value={formData.empStatus} onChange={e => setFormData({ ...formData, empStatus: e.target.value })} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-900 focus:outline-none">
                                                    <option value="salaried">Salaried</option>
                                                    <option value="self_employed">Self Employed</option>
                                                    <option value="business">Business</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">Monthly Income</label>
                                                <select required value={formData.income} onChange={e => setFormData({ ...formData, income: e.target.value })} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-900 focus:outline-none">
                                                    <option value="">Select Range</option>
                                                    <option value="300000">₹25k - ₹40k</option>
                                                    <option value="500000">₹40k - ₹80k</option>
                                                    <option value="1000000">₹80k - ₹1.2L</option>
                                                    <option value="1500000">₹1.2L+</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="pt-4">
                                            <button disabled={loading} type="submit" className="w-full bg-slate-900 hover:bg-blue-900 disabled:bg-slate-500 text-white font-semibold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                                                {loading ? <span className="animate-spin text-xl">⏳</span> : 'Final Submit Securely'}
                                            </button>
                                        </div>
                                    </motion.form>
                                )}
                            </div>
                        </>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default LeadModal;
