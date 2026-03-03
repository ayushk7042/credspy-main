// import { useState, useEffect } from 'react';
// import { useParams, Link } from 'react-router-dom';
// import { getCardById, getReviewsByCard, addReview, trackAffiliateClick, captureLead } from '../api';
// import AdSlot from '../components/AdSlot';
// import SeoHead from '../components/SeoHead';
// import { proxiedImage } from '../utils/proxyImage';
// import CardCalculator from '../components/CardCalculator';
// import LeadModal from '../components/LeadModal';
// import { CheckCircle2, Star, ChevronDown, ChevronUp } from 'lucide-react';

// export default function CardDetail() {
//   const { id } = useParams();
//   const [card, setCard] = useState(null);
//   const [reviews, setReviews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [reviewForm, setReviewForm] = useState({ username: '', comment: '', rating: 5 });
//   const [submitStatus, setSubmitStatus] = useState('');
//   const [activeAccordion, setActiveAccordion] = useState('benefits');
//   const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//     if (!id) return;
//     getCardById(id)
//       .then((r) => {
//         if (r.status === 301 && r.data?.redirect && r.data?.to) {
//           window.location.replace(r.data.to);
//           return;
//         }
//         setCard(r.data);
//       })
//       .catch((err) => {
//         if (err.response?.status === 301 && err.response?.data?.to) {
//           window.location.replace(err.response.data.to);
//           return;
//         }
//         setCard(null);
//       })
//       .finally(() => setLoading(false));
//   }, [id]);

//   useEffect(() => {
//     if (!id) return;
//     getReviewsByCard(id).then((r) => setReviews(r.data || [])).catch(() => setReviews([]));
//   }, [id]);

//   const handleApply = () => {
//     if (card?.affiliate?._id) {
//       trackAffiliateClick(card.affiliate._id, card._id).catch(() => { });
//     }
//     if (card?.applyLink) window.open(card.applyLink, '_blank', 'noopener,noreferrer');
//   };

//   const handleReviewSubmit = async (e) => {
//     e.preventDefault();
//     if (!reviewForm.username.trim() || !reviewForm.comment.trim()) return;
//     setSubmitStatus('loading');
//     try {
//       await addReview(id, reviewForm);
//       setReviews((prev) => [{ ...reviewForm, _id: Date.now(), createdAt: new Date().toISOString() }, ...prev]);
//       setReviewForm({ username: '', comment: '', rating: 5 });
//       setSubmitStatus('success');
//     } catch {
//       setSubmitStatus('error');
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
//         <div className="relative">
//           <div className="h-14 w-14 rounded-full border-2 border-amber-500/20" />
//           <div className="absolute inset-0 h-14 w-14 rounded-full border-2 border-transparent border-t-amber-500 animate-spin" />
//         </div>
//         <p className="mt-4 text-sm text-[var(--credspy-muted)] animate-pulse">Loading card...</p>
//       </div>
//     );
//   }

//   if (!card) {
//     return (
//       <div className="mx-auto max-w-7xl px-4 py-24 text-center">
//         <div className="card-glass rounded-2xl py-16 px-8 border border-[var(--credspy-border)] max-w-md mx-auto">
//           <div className="h-16 w-16 rounded-full bg-[var(--credspy-surface)] flex items-center justify-center mx-auto mb-6">
//             <svg className="h-8 w-8 text-[var(--credspy-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
//           </div>
//           <h2 className="text-xl font-semibold text-white">Card not found</h2>
//           <p className="mt-2 text-sm text-[var(--credspy-muted)]">The card you're looking for doesn't exist or has been removed.</p>
//           <Link to="/cards" className="mt-6 inline-flex btn-primary">← Back to cards</Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
//       <SeoHead title={card.title} description={card.description || `${card.title} - ${card.fees || ''} - Apply now`} image={card.image} type="product" card={card} seoMeta={card.seoMeta} />

//       {/* Breadcrumb */}
//       <nav className="flex items-center gap-2 text-sm text-[var(--credspy-muted)] mb-8">
//         <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
//         <span>/</span>
//         <Link to="/cards" className="hover:text-amber-400 transition-colors">Cards</Link>
//         <span>/</span>
//         <span className="text-amber-400/90 truncate max-w-[200px]">{card.title}</span>
//       </nav>

//       <div className="grid gap-10 lg:grid-cols-3">

//         {/* ================= LEFT CONTENT ================= */}
//         <div className="lg:col-span-2 space-y-8">

//           {/* ---------- CARD HERO SECTION ---------- */}
//           <div className="card-glass rounded-3xl border border-[var(--credspy-border)] p-8 sm:p-10 shadow-xl">

//             <div className="flex flex-col items-center text-center">

//               {card.image && (
//                 <div className="relative w-full max-w-xs mb-8 group">
//                   <div className="rounded-2xl overflow-hidden shadow-2xl border border-amber-500/20 bg-[var(--credspy-surface)] ring-2 ring-amber-500/10 group-hover:ring-amber-500/25 transition-all duration-500">
//                     <img
//                       src={proxiedImage(card.image)}
//                       alt={card.title}
//                       loading="lazy"
//                       className="w-full h-auto object-contain p-4 transition-all duration-300 hover:scale-105"
//                     />
//                   </div>
//                 </div>
//               )}

//               <h1 className="text-2xl sm:text-3xl font-bold text-white">
//                 {card.title}
//               </h1>

//               <div className="mt-4 flex flex-wrap justify-center gap-3">
//                 {card.bank && (
//                   <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-200">
//                     {card.bank}
//                   </span>
//                 )}
//                 {card.ratingAvg != null && (
//                   <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-sm font-bold text-amber-400">
//                     ★ {card.ratingAvg} ({card.ratingCount})
//                   </span>
//                 )}
//                 {card.network_url && (
//                   <span className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-sm font-medium text-blue-300">
//                     Top Card Network
//                   </span>
//                 )}
//               </div>

//               {/* Advanced API Details Grid */}
//               <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 w-full text-left">
//                 <div className="bg-white/5 rounded-xl p-4 border border-white/10">
//                   <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Annual Fee</p>
//                   <p className="font-bold text-white text-sm">{card.annual_fee_text || card.fees || 'Free'}</p>
//                 </div>
//                 <div className="bg-white/5 rounded-xl p-4 border border-white/10">
//                   <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Fee Waiver</p>
//                   <p className="font-bold text-emerald-400 text-sm">{card.annual_fee_waiver || 'Not Available'}</p>
//                 </div>
//                 <div className="bg-white/5 rounded-xl p-4 border border-white/10">
//                   <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Reward Value</p>
//                   <p className="font-bold text-amber-400 text-sm">{card.reward_conversion_rate || '1 RP = ₹0.25'}</p>
//                 </div>
//                 <div className="bg-white/5 rounded-xl p-4 border border-white/10">
//                   <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Interest Rate</p>
//                   <p className="font-bold text-white text-sm">{card.interestRate || 'Standard'}</p>
//                 </div>
//               </div>

//               {/* {card.applyLink ? ( */}
//               {card.applyLink || card.network_url ? (
//                 <button
//                   onClick={handleApply}
//                   className="mt-8 btn-primary px-10 py-4 text-lg rounded-xl shadow-lg shadow-amber-500/30 hover:shadow-amber-500/40 w-full md:w-auto"
//                 >
//                   Apply Now →
//                 </button>
//               ) : (
//                 <button
//                   onClick={() => setIsLeadModalOpen(true)}
//                   className="mt-8 bg-slate-900 hover:bg-blue-900 text-white font-medium px-10 py-4 text-lg rounded-xl shadow-lg shadow-blue-900/30 hover:shadow-blue-900/40 transition-all flex justify-center items-center gap-2 w-full md:w-auto"
//                 >
//                   Fast-Track Application ✨
//                 </button>
//               )}

//               {card && (
//                 <LeadModal
//                   isOpen={isLeadModalOpen}
//                   onClose={() => setIsLeadModalOpen(false)}
//                   card={card}
//                 />
//               )}

//             </div>
//           </div>

//           {/* ---------- DESCRIPTION ---------- */}
//           {card.description && (
//             <div className="card-glass rounded-2xl border border-[var(--credspy-border)] p-6">
//               <h2 className="text-lg font-semibold text-white mb-3">
//                 About this Card
//               </h2>
//               <p className="text-gray-300 leading-relaxed text-sm">
//                 {card.description}
//               </p>
//             </div>
//           )}

//           {/* ---------- CARD CALCULATOR ---------- */}
//           <CardCalculator card={card} />

//           {/* ---------- GREAT.CARDS DATA ACCORDION ---------- */}
//           <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden mb-8">

//             <button
//               onClick={() => setActiveAccordion(activeAccordion === 'benefits' ? '' : 'benefits')}
//               className="w-full flex justify-between items-center p-6 bg-slate-50 border-b border-gray-100 hover:bg-slate-100 transition-colors"
//             >
//               <h2 className="text-xl font-bold text-slate-900 font-poppins flex items-center gap-2">
//                 Benefits & Product USPs
//               </h2>
//               {activeAccordion === 'benefits' ? <ChevronUp className="text-slate-500" /> : <ChevronDown className="text-slate-500" />}
//             </button>

//             {activeAccordion === 'benefits' && (
//               <div className="p-6 grid sm:grid-cols-2 gap-6 bg-white">
//                 {card.product_usps?.length > 0 ? (
//                   card.product_usps.map((usp, i) => (
//                     <div key={i} className="flex gap-4 p-4 rounded-xl border border-sky-100 bg-sky-50/50">
//                       <CheckCircle2 className="w-6 h-6 text-sky-500 flex-shrink-0" />
//                       <div>
//                         <h4 className="font-semibold text-slate-900">{usp.header}</h4>
//                         <p className="text-sm text-slate-600 mt-1">{usp.description}</p>
//                       </div>
//                     </div>
//                   ))
//                 ) : card.benefits?.length > 0 ? (
//                   card.benefits.map((b, i) => (
//                     <div key={i} className="flex gap-4 p-4 rounded-xl border border-sky-100 bg-sky-50/50">
//                       <CheckCircle2 className="w-5 h-5 text-sky-500 flex-shrink-0" />
//                       <span className="text-sm text-slate-700 font-medium">{b}</span>
//                     </div>
//                   ))
//                 ) : (
//                   <p className="text-slate-500">No specific benefits listed.</p>
//                 )}
//               </div>
//             )}

//             <button
//               onClick={() => setActiveAccordion(activeAccordion === 'faqs' ? '' : 'faqs')}
//               className="w-full flex justify-between items-center p-6 bg-slate-50 border-b border-gray-100 hover:bg-slate-100 transition-colors"
//             >
//               <h2 className="text-xl font-bold text-slate-900 font-poppins flex items-center gap-2">
//                 Frequently Asked Questions
//               </h2>
//               {activeAccordion === 'faqs' ? <ChevronUp className="text-slate-500" /> : <ChevronDown className="text-slate-500" />}
//             </button>

//             {activeAccordion === 'faqs' && (
//               <div className="p-6 space-y-4 bg-white">
//                 {card.faqs?.length > 0 ? (
//                   card.faqs.map((faq, i) => (
//                     <div key={i} className="p-5 rounded-xl border border-gray-100 bg-slate-50">
//                       <h4 className="font-semibold text-slate-900 mb-2 flex gap-2">
//                         <span className="text-amber-500 font-bold">Q.</span> {faq.question}
//                       </h4>
//                       <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line pl-6">
//                         {faq.answer.replace(/<[^>]*>?/gm, '')}
//                       </p>
//                     </div>
//                   ))
//                 ) : (
//                   <p className="text-slate-500">No FAQs available for this card.</p>
//                 )}
//               </div>
//             )}

//           </div>

//           {/* ---------- OFFERS ---------- */}
//           {card.offers?.length > 0 && (
//             <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">
//               <h3 className="text-emerald-400 font-semibold mb-4">
//                 Special Offers
//               </h3>
//               <ul className="space-y-2 text-sm text-gray-300">
//                 {card.offers.map((o, i) => (
//                   <li key={i} className="flex gap-2">
//                     <span className="text-emerald-400">★</span> {o}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* ---------- REVIEWS ---------- */}
//           <div className="rounded-2xl border border-white/10 bg-[var(--credspy-card)] p-6">
//             <h2 className="text-xl font-semibold text-white mb-6">
//               Reviews
//             </h2>

//             {/* Review Form */}
//             <form onSubmit={handleReviewSubmit} className="space-y-4">
//               <input
//                 type="text"
//                 value={reviewForm.username}
//                 onChange={(e) =>
//                   setReviewForm((p) => ({ ...p, username: e.target.value }))
//                 }
//                 placeholder="Your name"
//                 className="w-full rounded-xl bg-black/20 border border-white/10 px-4 py-2 text-white"
//                 required
//               />

//               <textarea
//                 value={reviewForm.comment}
//                 onChange={(e) =>
//                   setReviewForm((p) => ({ ...p, comment: e.target.value }))
//                 }
//                 rows={3}
//                 placeholder="Write your review..."
//                 className="w-full rounded-xl bg-black/20 border border-white/10 px-4 py-2 text-white"
//                 required
//               />

//               <button
//                 type="submit"
//                 className="px-6 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-black font-medium"
//               >
//                 Submit Review
//               </button>
//             </form>

//             {/* Review List */}
//             <div className="mt-8 space-y-4">
//               {reviews.length > 0 ? (
//                 reviews.map((r) => (
//                   <div
//                     key={r._id}
//                     className="rounded-xl border border-white/10 bg-black/20 p-4"
//                   >
//                     <div className="flex justify-between items-center">
//                       <span className="text-white font-medium">
//                         {r.username}
//                       </span>
//                       <span className="text-amber-400 text-sm">
//                         {"★".repeat(r.rating)}
//                       </span>
//                     </div>
//                     <p className="text-gray-300 text-sm mt-2">
//                       {r.comment}
//                     </p>
//                   </div>
//                 ))
//               ) : (
//                 <p className="text-gray-400 text-sm">
//                   No reviews yet.
//                 </p>
//               )}
//             </div>
//           </div>

//         </div>

//         {/* ================= SIDEBAR ================= */}
//         <aside className="hidden lg:block">
//           <div className="sticky top-28 space-y-6">
//             <div className="card-glass rounded-2xl border border-[var(--credspy-border)] p-6 shadow-lg">
//               <AdSlot slot="sidebar" />
//             </div>
//           </div>
//         </aside>

//       </div>
//     </div>
//   );
// }







import { useState, useEffect, useMemo  } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  getCardById,
  getReviewsByCard,
  addReview,
  trackAffiliateClick,
   getCards
} from '../api';
import SeoHead from '../components/SeoHead';
import { proxiedImage } from '../utils/proxyImage';
import CardCalculator from '../components/CardCalculator';
import LeadModal from '../components/LeadModal';
import {
  CheckCircle2,
  Star,
  ShieldCheck,
  Crown,
  TrendingUp
} from 'lucide-react';

export default function CardDetail() {
  const { id } = useParams();
  const [card, setCard] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
const [similarCards, setSimilarCards] = useState([]);
const [allCards, setAllCards] = useState([]);
const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
const [selectedCompare, setSelectedCompare] = useState([]);


useEffect(() => {
  getCards()
    .then((r) => {
      setAllCards(r.data || []);
    })
    .catch(() => setAllCards([]));
}, []);

const toggleCompare = (compareCard) => {
  setSelectedCompare((prev) => {
    const exists = prev.find((c) => c._id === compareCard._id);

    if (exists) {
      return prev.filter((c) => c._id !== compareCard._id);
    }

    if (prev.length >= 3) return prev;

    return [...prev, compareCard];
  });
};



const approvalScore = useMemo(() => {
  if (!card?.ratingAvg) return 75;
  return Math.min(95, Math.round(card.ratingAvg * 20));
}, [card]);



useEffect(() => {
  getCards()
    .then((r) => {
      const filtered = r.data
        ?.filter((c) => c._id !== id && c.bank === card?.bank)
        ?.slice(0, 3);
      setSimilarCards(filtered || []);
    })
    .catch(() => setSimilarCards([]));
}, [id, card]);


  useEffect(() => {
    window.scrollTo(0, 0);
    getCardById(id)
      .then((r) => setCard(r.data))
      .catch(() => setCard(null))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    getReviewsByCard(id)
      .then((r) => setReviews(r.data || []))
      .catch(() => setReviews([]));
  }, [id]);

  const handleApply = () => {
    if (card?.affiliate?._id) {
      trackAffiliateClick(card.affiliate._id, card._id).catch(() => {});
    }

    const link = card?.applyLink || card?.network_url;

    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer');
    } else {
      setIsLeadModalOpen(true);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-white">
        Loading Premium Card Experience...
      </div>
    );
  }

  if (!card) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-white">
        Card not found.
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-black via-slate-900 to-black min-h-screen text-white">
      {/* <SeoHead title={card.title} description={card.description} /> */}



<SeoHead
  title={card.meta_title || card.title}
  description={card.meta_description || card.description}
/>
      <div className="max-w-7xl mx-auto px-4 py-12 grid lg:grid-cols-3 gap-10">

        {/* ================= LEFT CONTENT ================= */}
        <div className="lg:col-span-2 space-y-10">





          {/* HERO SECTION */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

{/* 
<div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden">
  
  {/* 
  <div className="absolute -top-20 -left-20 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl animate-pulse" />
  <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse" /> */}


            <div className="flex flex-col items-center text-center">

              {card.image && (
                <img
                  src={proxiedImage(card.image)}
                  alt={card.title}
                 className="w-72 rounded-2xl shadow-2xl mb-6 hover:scale-105 transition duration-500"
                //className="w-72 rounded-2xl shadow-[0_20px_60px_rgba(255,193,7,0.4)] mb-6 hover:scale-110 hover:rotate-1 transition-all duration-700"
                />
              )}

              <h1 className="text-3xl font-bold">{card.title}</h1>

              <div className="flex flex-wrap justify-center gap-3 mt-4">
                {card.bank && (
                  <span className="px-4 py-1 bg-white/10 rounded-full text-sm">
                    {card.bank}
                  </span>
                )}



{/* Approval Meter */}
<div className="mt-8 w-full max-w-md">
  <div className="flex justify-between text-xs mb-1 text-gray-400">
    <span>Approval Chances</span>
    <span>{approvalScore}%</span>
  </div>

  <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
    <div
      className="h-3 bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all duration-1000"
      style={{ width: `${approvalScore}%` }}
    />
  </div>
</div>


                {card.ratingAvg && (
                  <span className="px-4 py-1 bg-amber-500/20 text-amber-400 rounded-full text-sm flex items-center gap-1">
                    <Star size={14} /> {card.ratingAvg} ({card.ratingCount})
                  </span>
                )}

                {card.commissionable && (
                  <span className="px-4 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm flex items-center gap-1">
                    <TrendingUp size={14} /> High Approval
                  </span>
                )}

                {card.invite_only && (
                  <span className="px-4 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm flex items-center gap-1">
                    <Crown size={14} /> Invite Only
                  </span>
                )}
              </div>

              {/* Key Stats Grid */}
              {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 w-full text-left">
                <InfoBox title="Annual Fee" value={card.annual_fee_text || card.fees || 'Free'} />
                <InfoBox title="Fee Waiver" value={card.annual_fee_waiver || '—'} />
                <InfoBox title="Reward Rate" value={card.reward_conversion_rate || 'Standard'} />
                <InfoBox title="Interest Rate" value={card.interestRate || 'Standard'} />
              </div> */}


<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 w-full text-left">

  <InfoBox title="Annual Fee" value={card.annual_fee_text || card.fees || 'Free'} />
  <InfoBox title="Joining Fee" value={card.joining_fee_text || '—'} />
  <InfoBox title="Fee Waiver" value={card.annual_fee_waiver || '—'} />
  <InfoBox title="Reward Rate" value={card.reward_conversion_rate || 'Standard'} />

  <InfoBox title="Interest Rate" value={card.interestRate || 'Standard'} />
  <InfoBox title="Income Required" value={card.min_income || 'Not Specified'} />
  <InfoBox title="Age Criteria" value={card.age_criteria || '18+'} />
  <InfoBox title="Employment Type" value={card.employment_type || 'All'} />

</div>

              {/* <button
                onClick={handleApply}
                className="mt-10 bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-black font-bold px-12 py-4 rounded-2xl text-lg shadow-xl transition-all duration-300"
              >
               


               <span className="relative z-10">Apply Now →</span>
<div className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-100 transition-opacity duration-500 blur-xl" />

<div className="flex justify-center gap-6 mt-6 text-xs text-gray-500">
  <span>✔ RBI Compliant</span>
  <span>✔ Secure Application</span>
  <span>✔ No Spam Calls</span>
</div>


              </button> */}


<button
  onClick={handleApply}
  className="mt-10 bg-gradient-to-r from-amber-400 to-amber-600 
             hover:from-amber-500 hover:to-amber-700 
             text-black font-bold px-12 py-4 rounded-2xl 
             text-lg shadow-lg transition-all duration-300 
             hover:scale-105 active:scale-95"
>
  Apply Now →
</button>

{/* Trust Badges OUTSIDE button */}
<div className="flex justify-center gap-6 mt-6 text-xs text-gray-500">
  <span>✔ RBI Compliant</span>
  <span>✔ Secure Application</span>
  <span>✔ No Spam Calls</span>
</div>



<button
  onClick={() => toggleCompare(card)}
  className="mt-4 text-sm text-amber-400 hover:underline"
>
  {selectedCompare.find((c) => c._id === card._id)
    ? "✓ Added to Compare"
    : "+ Add to Compare"}
</button>

              <LeadModal
                isOpen={isLeadModalOpen}
                onClose={() => setIsLeadModalOpen(false)}
                card={card}
              />
            </div>
          </div>


{card.invite_only && (
  <Section title="Exclusive Access">
    <p className="text-purple-400">
      This is an invite-only premium credit card.
    </p>
  </Section>
)}

{card.commissionable && (
  <Section title="High Approval Probability">
    <p className="text-emerald-400">
      This card has higher approval chances and strong bank tie-ups.
    </p>
  </Section>
)}



{/* TAGS SECTION */}
{card.tags?.length > 0 && (
  <Section title="Best For">
    <div className="flex flex-wrap gap-3">
      {card.tags.map((tag, i) => (
        <span
          key={i}
          className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm"
        >
          {tag.name}
        </span>
      ))}
    </div>
  </Section>
)}


          {/* DESCRIPTION */}
          {card.description && (
            <Section title="About This Card">
              <p className="text-gray-300 leading-relaxed">
                {card.description}
              </p>
            </Section>
          )}



          {/* ANNUAL SAVINGS */}
{card.annual_saving && (
  <Section title="Estimated Annual Savings">
    <p className="text-2xl font-bold text-emerald-400">
      ₹ {card.annual_saving}
    </p>
  </Section>
)}

          {/* PRODUCT USPs */}
          {card.product_usps?.length > 0 && (
            <Section title="Benefits & Highlights">
              <div className="grid sm:grid-cols-2 gap-6">
                {card.product_usps.map((usp, i) => (
                  <div key={i} 
                  // className="bg-white/5 border border-white/10 p-5 rounded-xl">
                  className="bg-gradient-to-br from-white/5 to-white/10 border border-white/10 p-5 rounded-xl backdrop-blur-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                    <div className="flex gap-3 items-start">
                      <CheckCircle2 className="text-emerald-400 mt-1" />
                      <div>
                        <h4 className="font-semibold">{usp.header}</h4>
                        <p className="text-sm text-gray-400 mt-1">
                          {usp.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* OFFERS */}
          {card.offers?.length > 0 && (
            <Section title="Special Offers">
              <ul className="space-y-3">
                {card.offers.map((offer, i) => (
                  <li key={i} className="flex gap-2 text-emerald-400">
                    <ShieldCheck size={18} /> {offer}
                  </li>
                ))}
              </ul>
            </Section>
          )}


{/* SPENDING EXCLUSIONS */}
{card.exclusion_spends && (
  <Section title="Spending Exclusions">
    <p className="text-gray-400 text-sm">
      {card.exclusion_spends}
    </p>
  </Section>
)}


{/* REWARD CATALOGUE */}
{card.redemption_catalogue && card.redemption_catalogue !== "N/A" && (
  <Section title="Rewards Catalogue">
    <a
      href={card.redemption_catalogue}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block bg-amber-500 hover:bg-amber-600 text-black px-6 py-3 rounded-xl font-semibold"
    >
      View Full Reward Catalogue →
    </a>
  </Section>
)}



          {/* FAQs */}
          {card.faqs?.length > 0 && (
            <Section title="FAQs">
              <div className="space-y-5">
                {card.faqs.map((faq, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-5 rounded-xl">
                    <h4 className="font-semibold mb-2">
                      Q. {faq.question}
                    </h4>
                    <p className="text-sm text-gray-400 whitespace-pre-line">
                      {faq.answer?.replace(/<[^>]*>?/gm, '')}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          )}



{/* ================= SEO BLOG PREMIUM SECTION ================= */}
{card.seo_blog && (
  <div className="relative bg-gradient-to-br from-gray-900/80 via-gray-800/70 to-black/80 
                  border border-gray-700 rounded-3xl p-10 shadow-2xl overflow-hidden mt-12">

    {/* Decorative floating shapes */}
    <div className="absolute -top-16 -left-16 w-64 h-64 bg-amber-500/20 rounded-full blur-3xl animate-pulse" />
    <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />

    {/* Header */}
    <h2 className="text-3xl font-extrabold mb-8 text-amber-400 drop-shadow-lg">
      In-Depth Card Insights
    </h2>

    {/* Blog content */}
    <div
      className="prose prose-invert max-w-none space-y-8 text-gray-200
                 prose-headings:text-amber-300 prose-headings:font-bold 
                 prose-p:leading-relaxed prose-p:text-gray-300
                 prose-ul:list-disc prose-ul:pl-5 prose-li:mb-2
                 prose-ol:list-decimal prose-ol:pl-5 prose-li:mb-2
                 prose-table:border prose-th:border prose-td:border
                 prose-th:px-4 prose-td:px-4 prose-th:py-2 prose-td:py-2
                 prose-table:rounded-xl prose-table:overflow-x-auto"
      dangerouslySetInnerHTML={{ __html: card.seo_blog }}
    />

    {/* Call to Action Gradient Box */}
    <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-amber-500/30 to-purple-500/30 
                    backdrop-blur-lg border border-white/10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-lg font-semibold text-white">
        Ready to apply and unlock rewards with the {card.title}?
      </p>
      <button
        onClick={handleApply}
        className="bg-gradient-to-r from-amber-400 to-amber-600 
                   hover:from-amber-500 hover:to-amber-700 
                   text-black font-bold px-8 py-3 rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
      >
        Apply Now →
      </button>
    </div>
  </div>
)}




{/* ================= SEO BLOG SECTION ================= */}
{/* {card.seo_blog && (
  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl mt-10 prose prose-invert max-w-none">
    <h2 className="text-2xl font-bold mb-4">Card Insights & Features</h2>

    <div
      className="space-y-6"
      dangerouslySetInnerHTML={{ __html: card.seo_blog }}
    />
  </div>
)}
 */}




{/* PREMIUM COMPARISON */}
{card.comparison_cards?.length > 0 && (
  <Section title="Compare With Similar Cards">
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-gray-400 border-b border-white/10">
            <th className="text-left py-3">Card</th>
            <th>Annual Fee</th>
            <th>Rewards</th>
            <th>Apply</th>
          </tr>
        </thead>
        <tbody>
          {card.comparison_cards.map((c, i) => (
            <tr key={i} className="border-b border-white/5">
              <td className="py-4">{c.title}</td>
              <td className="text-center">{c.annual_fee_text || '—'}</td>
              <td className="text-center">{c.reward_conversion_rate || 'Standard'}</td>
              <td className="text-center">
                <Link
                  to={`/card/${c._id}`}
                  className="text-amber-400 hover:underline"
                >
                  View →
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Section>
)}



{/* PROS & CONS */}
{(card.pros?.length > 0 || card.cons?.length > 0) && (
  <Section title="Pros & Cons">
    <div className="grid md:grid-cols-2 gap-6">
      
      {card.pros?.length > 0 && (
        <div>
          <h4 className="text-emerald-400 font-semibold mb-3">Pros</h4>
          <ul className="space-y-2">
            {card.pros.map((pro, i) => (
              <li key={i} className="text-sm text-gray-300">
                ✓ {pro}
              </li>
            ))}
          </ul>
        </div>
      )}

      {card.cons?.length > 0 && (
        <div>
          <h4 className="text-red-400 font-semibold mb-3">Cons</h4>
          <ul className="space-y-2">
            {card.cons.map((con, i) => (
              <li key={i} className="text-sm text-gray-300">
                ✕ {con}
              </li>
            ))}
          </ul>
        </div>
      )}

    </div>
  </Section>
)}




{/* REVIEWS */}
{reviews.length > 0 && (
  <Section title="Customer Reviews">
    <div className="space-y-4">
      {reviews.map((review, i) => (
        <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-xl">
          <div className="flex justify-between mb-2">
            <span className="font-semibold">{review.name || "Verified User"}</span>
            <span className="text-amber-400 flex items-center gap-1">
              <Star size={14} /> {review.rating}
            </span>
          </div>
          <p className="text-sm text-gray-400">{review.comment}</p>
        </div>
      ))}
    </div>
  </Section>
)}


          <CardCalculator card={card} />




{/* SIMILAR CARDS */}
{similarCards.length > 0 && (
  <Section title="You May Also Like">
    <div className="grid md:grid-cols-3 gap-6">
      {similarCards.map((c) => (
        <Link





        
          key={c._id}
          to={`/card/${c._id}`}
          className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition"
        >
          <h4 className="font-semibold mb-2">{c.title}

<div className="flex justify-between items-center mt-3">
  <p className="text-xs text-gray-400">{c.bank}</p>

  <button
    onClick={(e) => {
      e.preventDefault();
      toggleCompare(c);
    }}
    className="text-xs text-amber-400 hover:underline"
  >
    {selectedCompare.find((x) => x._id === c._id)
      ? "✓ Added"
      : "+ Compare"}
  </button>
</div>


          </h4>
          <p className="text-xs text-gray-400">{c.bank}</p>
        </Link>
      ))}
    </div>
  </Section>
)}


{/* 
{card.network_name && (
  <Section title="Network Details">
    <p className="text-gray-400 text-sm">
      Network: {card.network_name}
    </p>
  </Section>
)} */}



{card.network_name && (
  <Section title="Card Network">
    <div className="flex items-center gap-3">
      <div className="px-5 py-2 bg-blue-500/20 text-blue-400 rounded-full font-semibold">
        {card.network_name}
      </div>
    </div>
  </Section>
)}


        </div>




        {/* ================= PREMIUM SIDEBAR ================= */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-6">


{/* ================= COMPARE PANEL ================= */}
<div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

  <h3 className="text-lg font-semibold mb-4">
    Compare Cards ({selectedCompare.length}/3)
  </h3>


{/* ALL CARDS SELECTOR */}
<div className="mb-5">
  <select
    className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-sm"
    onChange={(e) => {
      const selected = allCards.find(c => c._id === e.target.value);
      if (selected) toggleCompare(selected);
    }}
  >
    <option value="">+ Add Card to Compare</option>
    {allCards
      .filter(c => !selectedCompare.find(sc => sc._id === c._id))
      .map(c => (
        <option key={c._id} value={c._id}>
          {c.title} ({c.bank})
        </option>
      ))}
  </select>
</div>



  {selectedCompare.length === 0 && (
    <p className="text-xs text-gray-500">
      Add cards to compare features.
    </p>
  )}

  <div className="space-y-3">
    {selectedCompare.map((c) => (
      <div
        key={c._id}
        className="flex justify-between items-center bg-white/5 px-3 py-2 rounded-lg"
      >
        <span className="text-xs truncate">{c.title}</span>

        <button
          onClick={() => toggleCompare(c)}
          className="text-red-400 text-xs"
        >
          ✕
        </button>
      </div>
    ))}
  </div>

  {selectedCompare.length >= 2 && (
    // <Link
    //   to={`/compare?ids=${selectedCompare
    //     .map((c) => c._id)
    //     .join(",")}`}
    //   className="block mt-5 text-center bg-gradient-to-r from-amber-400 to-amber-600 text-black font-semibold py-3 rounded-xl hover:scale-105 transition"
    // >
    //   Compare Now →
    // </Link>

<button
  onClick={() => setIsCompareModalOpen(true)}
  className="block mt-5 w-full text-center bg-gradient-to-r from-amber-400 to-amber-600 text-black font-semibold py-3 rounded-xl hover:scale-105 transition"
>
  Compare Now →
</button>


  )}

</div>



            <div className="bg-gradient-to-br from-amber-500/10 to-amber-800/20 border border-amber-500/20 rounded-3xl p-8 shadow-2xl">
              <h3 className="text-xl font-bold mb-4">Ready to Apply?</h3>

              <p className="text-gray-400 text-sm mb-6">
                Get instant approval & premium benefits today.
              </p>

              <button
                onClick={handleApply}
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-4 rounded-xl transition"
              >
                Apply Securely →
              </button>

              <div className="mt-6 text-xs text-gray-500 text-center">
                100% Secure • No Hidden Charges
              </div>
            </div>

          </div>
        </aside>
      </div>



{/* MOBILE STICKY APPLY */}
<div className="lg:hidden fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-white/10 p-4 z-40">
  <button
    onClick={handleApply}
    className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-4 rounded-xl transition"
  >
    Apply Now →
  </button>
</div>



 {/* ================= COMPARE MODAL ================= */}
      {isCompareModalOpen && (
        <CompareModal
          cards={selectedCompare}
          onClose={() => setIsCompareModalOpen(false)}
        />
      )}


    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
      <h2 className="text-xl font-bold mb-6">{title}</h2>
      {children}
    </div>
  );
}

function InfoBox({ title, value }) {
  return (
    <div 
    // className="bg-white/5 border border-white/10 rounded-xl p-4">
    className="bg-white/5 border border-white/10 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-lg">
      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
        {title}
      </p>
      <p className="font-semibold text-sm">{value}</p>
    </div>
  );
}




function CompareModal({ cards, onClose }) {
  if (!cards || cards.length < 2) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-50 flex items-center justify-center p-6 animate-fadeIn">

      <div className="bg-gradient-to-br from-slate-900 to-black border border-white/10 rounded-3xl w-full max-w-6xl max-h-[90vh] overflow-auto p-8 relative shadow-2xl">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-6 text-gray-400 hover:text-white text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-8 text-center">
          Premium Card Comparison
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {cards.map((card) => (
            <div
              key={card._id}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center text-center"
            >
              {card.image && (
                <img
                  src={proxiedImage(card.image)}
                  alt={card.title}
                  className="w-40 mb-4 rounded-xl"
                />
              )}

              <h3 className="font-semibold text-lg mb-3">
                {card.title}
              </h3>

              <ComparisonItem label="Bank" value={card.bank} />
              <ComparisonItem label="Annual Fee" value={card.annual_fee_text || card.fees || 'Free'} />
              <ComparisonItem label="Fee Waiver" value={card.annual_fee_waiver || '—'} />
              <ComparisonItem label="Rewards" value={card.reward_conversion_rate || 'Standard'} />
              <ComparisonItem label="Interest Rate" value={card.interestRate || 'Standard'} />

<ComparisonItem label="Joining Fee" value={card.joining_fee_text || '—'} />
<ComparisonItem label="Income Required" value={card.min_income || '—'} />
<ComparisonItem label="Age Criteria" value={card.age_criteria || '—'} />
<ComparisonItem label="Employment Type" value={card.employment_type || '—'} />
<ComparisonItem label="Network" value={card.network_name || '—'} />


              <button
                onClick={() => {
                  const link = card?.applyLink || card?.network_url;
                  if (link) window.open(link, "_blank");
                }}
                className="mt-6 bg-amber-500 hover:bg-amber-600 text-black px-6 py-2 rounded-xl font-semibold"
              >
                Apply →
              </button>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

function ComparisonItem({ label, value }) {
  return (
    <div className="w-full border-t border-white/10 py-3 text-sm">
      <p className="text-gray-400 text-xs uppercase mb-1">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}