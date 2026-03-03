// import React, { useEffect, useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { ChevronRight, Filter, Star, Zap, ShieldCheck, Newspaper, FileText, ArrowRight, Quote } from 'lucide-react';
// import { Link } from 'react-router-dom';
// import useCardStore from '../store/useCardStore';
// import { getCategories, getNews, getPosts, getTestimonialsPublic } from '../api';
// import { proxiedImage } from '../utils/proxyImage';
// import NewsletterForm from '../components/NewsletterForm';

// const Home = () => {
//   const { cards, banks, loading, error, filters, setFilters, fetchData, getFilteredCards } = useCardStore();

//   // Extra states for restored sections
//   const [categories, setCategories] = useState([]);
//   const [news, setNews] = useState([]);
//   const [posts, setPosts] = useState([]);
//   const [testimonials, setTestimonials] = useState([]);

//   useEffect(() => {
//     fetchData();

//     // Fetch all the original data pieces
//     Promise.all([
//       getCategories(),
//       getNews({ limit: 3 }),
//       getPosts({ limit: 3 }),
//       getTestimonialsPublic()
//     ]).then(([catRes, newsRes, postRes, testRes]) => {
//       setCategories(catRes.data || []);
//       setNews(Array.isArray(newsRes.data) ? newsRes.data.slice(0, 3) : (newsRes.data?.news?.slice(0, 3) || []));
//       setPosts(Array.isArray(postRes.data) ? postRes.data.slice(0, 3) : (postRes.data?.posts?.slice(0, 3) || []));
//       setTestimonials(testRes.data || []);
//     }).catch(err => {
//       console.error("Error fetching extra home data:", err);
//     });
//   }, [fetchData]);

//   const featuredCards = cards.filter(c => c.isFeatured).slice(0, 3);
//   const displayCards = getFilteredCards();

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-slate-50">
//         <div className="w-12 h-12 border-4 border-blue-900 border-t-amber-500 rounded-full animate-spin"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-slate-50 min-h-screen font-inter">
//       {/* HERO SECTION */}
//       <section className="relative overflow-hidden bg-slate-900 pt-20 pb-32">
//         <div className="absolute inset-0 z-0">
//           <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply" />
//           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl" />
//           <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-3xl" />
//         </div>

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//           <div className="grid lg:grid-cols-2 gap-12 items-center">
//             {/* Left Content */}
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//             >
//               <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 mb-6 pb-2 pt-2 backdrop-blur-sm">
//                 <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]"></span>
//                 <span className="text-sm font-medium text-slate-300">Live API Integrated (25+ Fields)</span>
//               </div>

//               <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white font-poppins leading-tight mb-6 tracking-tight">
//                 Unlock Premium <br />
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-500">Credit Cards</span> Fast.
//               </h1>

//               <p className="text-lg text-slate-300 mb-8 max-w-xl leading-relaxed">
//                 Compare {cards.length}+ elite credit cards from top Indian banks. Discover hidden waivers, maximize reward conversions, and track lifetime free offers in real-time.
//               </p>

//               <div className="flex flex-wrap gap-4 items-center mb-10">
//                 <a href="#explore" className="relative group overflow-hidden bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 px-8 py-4 rounded-xl font-bold transition-all transform hover:-translate-y-1 shadow-[0_10px_40px_-10px_rgba(245,158,11,0.6)] flex items-center gap-2">
//                   <span className="relative z-10 flex items-center gap-2">Explore Elite Cards <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
//                   <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
//                 </a>
//               </div>

//               {/* Trust Stats */}
//               <div className="flex gap-8 text-white border-t border-slate-700/50 pt-8 mt-4">
//                 <div>
//                   <h4 className="text-3xl font-bold font-poppins text-white">40+</h4>
//                   <p className="text-slate-400 text-sm mt-1">Partner Banks</p>
//                 </div>
//                 <div>
//                   <h4 className="text-3xl font-bold font-poppins text-white">₹100Cr+</h4>
//                   <p className="text-slate-400 text-sm mt-1">Rewards Saved</p>
//                 </div>
//                 <div>
//                   <h4 className="text-3xl font-bold font-poppins text-white">100k+</h4>
//                   <p className="text-slate-400 text-sm mt-1">Users Served</p>
//                 </div>
//               </div>

//             </motion.div>

//             {/* Right Content - Floating Cards Animation */}
//             <div className="relative h-[500px] hidden lg:block perspective-1000">
//               <div className="absolute inset-0 flex items-center justify-center">

//                 {/* Decorative background circles */}
//                 <div className="absolute w-[400px] h-[400px] border border-slate-700/30 rounded-full animate-[spin_60s_linear_infinite]"></div>
//                 <div className="absolute w-[300px] h-[300px] border border-amber-500/20 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>

//                 {featuredCards.length > 0 ? featuredCards.map((card, idx) => (
//                   <motion.div
//                     key={card._id}
//                     className="absolute w-80 h-48 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-600/50 shadow-2xl p-6 glass-card backdrop-blur-xl"
//                     initial={{ opacity: 0, scale: 0.8, x: 100 }}
//                     animate={{
//                       opacity: 1 - (idx * 0.15),
//                       scale: 1 - (idx * 0.05),
//                       y: idx * 30,
//                       x: idx * 20,
//                       z: -(idx * 50),
//                       rotateY: -15,
//                       rotateX: 10
//                     }}
//                     transition={{ duration: 0.8, delay: idx * 0.2, type: "spring", stiffness: 100 }}
//                     style={{ zIndex: 10 - idx }}
//                   >
//                     <div className="flex justify-between items-start mb-10">
//                       <span className="text-white font-bold tracking-wider text-sm px-3 py-1 bg-white/10 rounded-full border border-white/5">{card.bank || 'Premium Bank'}</span>
//                       <svg className="w-8 h-8 opacity-50 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
//                     </div>
//                     <div>
//                       <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">{card.network_url ? 'Premium Network' : 'Credit Card'}</p>
//                       <h3 className="text-white font-medium text-lg leading-tight truncate w-full">{card.title}</h3>
//                     </div>
//                   </motion.div>
//                 )) : (
//                   <div className="w-80 h-48 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 flex items-center justify-center">
//                     <span className="text-slate-400 font-medium animate-pulse">Loading Premium Cards...</span>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Scrolling Bank Marquee */}
//         <div className="relative w-full overflow-hidden bg-slate-900/50 border-y border-slate-800 py-6 mt-20">
//           <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none"></div>
//           <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none"></div>
//           <div className="flex animate-[marquee_30s_linear_infinite] whitespace-nowrap opacity-50 hover:opacity-100 transition-opacity">
//             {['HDFC Bank', 'SBI Card', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra', 'Standard Chartered', 'Citibank', 'Yes Bank', 'IndusInd Bank', 'American Express', 'HDFC Bank', 'SBI Card', 'ICICI Bank', 'Axis Bank'].map((bank, i) => (
//               <div key={i} className="mx-8 text-xl font-bold text-slate-400 font-poppins flex items-center gap-3">
//                 <ShieldCheck className="w-6 h-6 text-slate-500" />
//                 {bank}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FILTER TABS & SEARCH SECTION */}
//       <section id="explore" className="py-8 bg-white border-b border-gray-100 sticky top-16 z-40 shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex flex-col md:flex-row justify-between items-center gap-6">
//             {/* Search */}
//             <div className="w-full md:w-1/3 relative">
//               <input
//                 type="text"
//                 placeholder="Search cards..."
//                 className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none transition-all shadow-sm"
//                 value={filters.search}
//                 onChange={(e) => setFilters({ search: e.target.value })}
//               />
//               <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
//             </div>

//             {/* Bank Chips */}
//             <div className="flex overflow-x-auto w-full md:w-2/3 gap-3 pb-2 scrollbar-hide">
//               <button
//                 onClick={() => setFilters({ bank: 'all' })}
//                 className={`flex-shrink-0 px-5 py-2.5 rounded-full font-medium text-sm transition-all ${filters.bank === 'all' ? 'bg-blue-900 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
//               >
//                 All Banks
//               </button>
//               {banks.map(bank => (
//                 <button
//                   key={bank._id}
//                   onClick={() => setFilters({ bank: bank.name })}
//                   className={`flex-shrink-0 px-5 py-2.5 rounded-full font-medium text-sm transition-all ${filters.bank === bank.name ? 'bg-blue-900 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
//                 >
//                   {bank.name}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CARDS GRID */}
//       <section className="py-16 bg-slate-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="mb-10 flex justify-between items-end">
//             <div>
//               <h2 className="text-3xl font-bold text-slate-900 font-poppins">Explore {displayCards.length} Cards</h2>
//               <p className="text-slate-500 mt-2">Find the card that suits your lifestyle</p>
//             </div>
//             <Link to="/cards" className="hidden sm:flex items-center gap-1 text-blue-900 font-semibold hover:text-blue-700 transition">
//               View All <ArrowRight className="w-4 h-4" />
//             </Link>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             <AnimatePresence>
//               {displayCards.slice(0, 9).map((card, index) => (
//                 <motion.div
//                   key={card._id}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, scale: 0.9 }}
//                   transition={{ duration: 0.3, delay: index * 0.05 }}
//                   className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col overflow-hidden"
//                 >
//                   <div className="relative aspect-[16/10] bg-slate-100 p-6 flex flex-col justify-between overflow-hidden">
//                     {card.image ? (
//                       <img src={proxiedImage(card.image)} alt={card.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
//                     ) : (
//                       <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-slate-900"></div>
//                     )}
//                     <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
//                     <div className="relative z-10 flex justify-between items-start w-full">
//                       <span className="bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
//                         {card.bank || 'Unknown Bank'}
//                       </span>
//                     </div>
//                     <div className="relative z-10 flex justify-between items-end w-full">
//                       <h3 className="text-xl font-bold text-white leading-tight drop-shadow-md pr-4">{card.title}</h3>
//                     </div>
//                   </div>

//                   <div className="p-6 flex-grow flex flex-col">
//                     <div className="flex gap-4 mb-4 pb-4 border-b border-gray-100 text-sm">
//                       <div className="flex-1">
//                         <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">Annual Fee</p>
//                         <p className="font-semibold text-slate-800">{card.annual_fee_text || card.fees || 'Free'}</p>
//                       </div>
//                       <div className="flex-1">
//                         <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">Rewards</p>
//                         <div className="flex items-center text-amber-500 font-semibold">
//                           <Star className="w-4 h-4 fill-current mr-1" /> Best Value
//                         </div>
//                       </div>
//                     </div>

//                     <p className="text-slate-600 text-sm flex-grow line-clamp-3 mb-6">
//                       {card.description || 'Experience premium lifestyle benefits and superior rewards with this credit card.'}
//                     </p>

//                     <Link
//                       to={`/cards/${card.slug || card._id}`}
//                       className="w-full bg-slate-900 hover:bg-blue-900 text-white py-3 rounded-xl font-medium text-center transition-colors shadow-md flex justify-center items-center gap-2"
//                     >
//                       View Details & Rewards <ChevronRight className="w-4 h-4" />
//                     </Link>
//                   </div>
//                 </motion.div>
//               ))}
//             </AnimatePresence>
//           </div>

//           {displayCards.length === 0 && (
//             <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
//               <Filter className="w-12 h-12 text-slate-300 mx-auto mb-4" />
//               <h3 className="text-lg font-medium text-slate-900">No cards found</h3>
//               <p className="text-slate-500 mt-1">Try adjusting your filters or search criteria.</p>
//               <button onClick={() => setFilters({ search: '', bank: 'all', category: 'all' })} className="mt-4 text-blue-900 hover:text-blue-700 font-medium">Clear all filters</button>
//             </div>
//           )}

//           {displayCards.length > 9 && (
//             <div className="text-center mt-12">
//               <Link to="/cards" className="inline-flex items-center gap-2 px-8 py-4 bg-white border border-gray-200 rounded-xl font-semibold text-slate-700 hover:border-blue-900 hover:text-blue-900 transition shadow-sm">
//                 Load More Cards <ArrowRight className="w-5 h-5" />
//               </Link>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* CATEGORIES SECTION (RESTORED) */}
//       {categories.length > 0 && (
//         <section className="py-16 bg-white border-t border-gray-100">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <h2 className="text-3xl font-bold text-slate-900 font-poppins mb-10 text-center">Top Card Categories</h2>
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//               {categories.slice(0, 8).map(cat => (
//                 <Link key={cat._id} to={`/cards?category=${cat._id}`} className="group p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-amber-500 hover:shadow-lg transition text-center flex flex-col items-center">
//                   <div className="w-16 h-16 rounded-full bg-blue-900 text-white flex items-center justify-center mb-4 group-hover:bg-amber-500 transition shadow-md">
//                     <ShieldCheck className="w-8 h-8" />
//                   </div>
//                   <h3 className="font-semibold text-slate-900 group-hover:text-blue-900">{cat.name}</h3>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* LATEST NEWS & BLOGS (RESTORED) */}
//       <section className="py-20 bg-slate-50 border-t border-gray-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid lg:grid-cols-2 gap-16">

//             {/* LATEST NEWS */}
//             {news.length > 0 && (
//               <div>
//                 <div className="flex justify-between items-end mb-8">
//                   <div>
//                     <h2 className="text-3xl font-bold text-slate-900 font-poppins flex items-center gap-3">
//                       <Newspaper className="w-8 h-8 text-blue-900" /> Latest News
//                     </h2>
//                   </div>
//                   <Link to="/news" className="text-sm font-semibold text-blue-900 hover:text-amber-500 transition">View All</Link>
//                 </div>
//                 <div className="space-y-6">
//                   {news.map(item => (
//                     <Link key={item._id} to={`/news/${item.slug || item._id}`} className="group flex gap-5 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
//                       <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-slate-200">
//                         {item.image ? (
//                           <img src={proxiedImage(item.image)} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
//                         ) : (
//                           <div className="w-full h-full flex items-center justify-center bg-blue-50 text-blue-300"><Newspaper className="w-8 h-8" /></div>
//                         )}
//                       </div>
//                       <div className="flex flex-col justify-center">
//                         <span className="text-xs font-semibold text-amber-500 mb-1">{new Date(item.createdAt).toLocaleDateString()}</span>
//                         <h3 className="font-bold text-slate-900 group-hover:text-blue-900 line-clamp-2 leading-snug">{item.title}</h3>
//                       </div>
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* LATEST BLOGS */}
//             {posts.length > 0 && (
//               <div>
//                 <div className="flex justify-between items-end mb-8">
//                   <div>
//                     <h2 className="text-3xl font-bold text-slate-900 font-poppins flex items-center gap-3">
//                       <FileText className="w-8 h-8 text-blue-900" /> Financial Guides
//                     </h2>
//                   </div>
//                   <Link to="/blog" className="text-sm font-semibold text-blue-900 hover:text-amber-500 transition">View All</Link>
//                 </div>
//                 <div className="grid gap-6">
//                   {posts.map(post => (
//                     <Link key={post._id} to={`/blog/${post.slug || post._id}`} className="group block bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
//                       <div className="flex flex-col sm:flex-row">
//                         <div className="w-full sm:w-1/3 aspect-video sm:aspect-square bg-slate-200 relative overflow-hidden">
//                           {post.image ? (
//                             <img src={proxiedImage(post.image)} alt={post.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition" />
//                           ) : (
//                             <div className="absolute inset-0 flex items-center justify-center bg-blue-50 text-blue-300"><FileText className="w-8 h-8" /></div>
//                           )}
//                         </div>
//                         <div className="p-5 sm:w-2/3 flex flex-col justify-center">
//                           <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{post.category || 'Guide'}</span>
//                           <h3 className="font-bold text-slate-900 group-hover:text-blue-900 line-clamp-2 leading-snug">{post.title}</h3>
//                           <p className="text-sm text-slate-500 mt-2 line-clamp-2">{post.description}</p>
//                         </div>
//                       </div>
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             )}

//           </div>
//         </div>
//       </section>

//       {/* TESTIMONIALS (RESTORED) */}
//       {testimonials.length > 0 && (
//         <section className="py-20 bg-blue-900 relative overflow-hidden">
//           <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-30"></div>
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//             <div className="text-center mb-12">
//               <h2 className="text-3xl font-bold text-white font-poppins">What Our Users Say</h2>
//               <p className="text-blue-200 mt-2">Join thousands of Indians finding their perfect cards</p>
//             </div>
//             <div className="grid md:grid-cols-3 gap-8">
//               {testimonials.slice(0, 3).map(test => (
//                 <div key={test._id} className="bg-slate-800/50 backdrop-blur-md rounded-2xl p-8 border border-white/10 relative">
//                   <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5" />
//                   <div className="flex items-center gap-1 text-amber-400 mb-6">
//                     {[...Array(test.rating || 5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
//                   </div>
//                   <p className="text-slate-300 italic mb-6">"{test.content}"</p>
//                   <div className="flex items-center gap-4">
//                     <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-700">
//                       {test.image ? <img src={proxiedImage(test.image)} alt={test.name} className="w-full h-full object-cover" /> : <div className="w-full h-full text-xl flex justify-center items-center text-white/30 font-bold">{test.name.charAt(0)}</div>}
//                     </div>
//                     <div>
//                       <h4 className="text-white font-bold">{test.name}</h4>
//                       <span className="text-sm text-blue-300">{test.role || 'Verified User'}</span>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* NEWSLETTER (RESTORED) */}
//       <section className="py-16 bg-white border-t border-gray-100">
//         <div className="max-w-3xl mx-auto px-4 text-center">
//           <h2 className="text-2xl font-bold text-slate-900 mb-4">Never Miss a Card Offer Again</h2>
//           <p className="text-slate-500 mb-8">Subscribe to our newsletter for the latest credit card launches, reward hacks, and exclusive lifetime free offers.</p>
//           <NewsletterForm />
//         </div>
//       </section>

//     </div>
//   );
// };

// export default Home;



















import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCards, getCategories, getTestimonialsPublic, getFaqsPublic, getSettings } from '../api';
import AdSlot from '../components/AdSlot';
import NewsletterForm from '../components/NewsletterForm';
import { proxiedImage } from '../utils/proxyImage';
import { IconCreditCard, IconRewards, IconCompare, IconSecure, IconWallet, IconCashback } from '../components/HeroIcons';
//import { ShieldCheck } from "lucide-react";
import {
  CreditCard,
  Star,
  ShieldCheck
} from "lucide-react";


export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    Promise.all([
      getCards({ sort: 'latest', limit: 12 }).then(r =>  {
   // console.log("HOME CARDS:", r.data);
    setFeatured(r.data?.cards || []);
  }),  
      getCategories().then(r => setCategories(r.data || [])),
      getTestimonialsPublic().then(r => setTestimonials(r.data || [])),
      getFaqsPublic().then(r => setFaqs(r.data || [])),
      getSettings().then(r => setSettings(r.data || {})).catch(() => {}),
    ]).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-14 w-14 animate-spin rounded-full border-4 border-amber-500/20 border-t-amber-500" />
          <p className="text-sm text-[var(--credspy-muted)]">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden bg-[var(--credspy-bg)]">
   



{/* 
<section className="relative overflow-hidden border-b border-[var(--credspy-border)] pt-0">
  


  <div className="absolute inset-0 bg-[var(--credspy-bg)]" />
  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.22),transparent_55%)]" />
  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(56,189,248,0.14),transparent_65%)]" />

  
  <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl animate-pulse" />
  <div className="absolute top-1/3 -right-24 w-96 h-96 bg-sky-400/20 rounded-full blur-3xl animate-pulse" />

  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 
                  py-8 sm:py-10 lg:py-12
                  grid lg:grid-cols-2 gap-14 items-center">

   
    <div className="relative">

    
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full 
                      border border-amber-400/40 bg-amber-400/10 
                      text-amber-300 text-sm font-semibold mb-5">
        <span className="h-2 w-2 rounded-full bg-amber-400 animate-ping" />
        India’s #1 Credit Card Platform
      </div>

      
      <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold leading-tight tracking-tight">
        <span className="block text-white">
          Smarter Way to
        </span>
        <span className="block bg-gradient-to-r from-amber-400 via-orange-400 to-sky-300 
                         bg-clip-text text-transparent drop-shadow-lg">
          Choose Your Credit Card
        </span>
      </h1>

      
      <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-xl">
        Compare India’s top credit cards for <b>cashback</b>, <b>rewards</b>, 
        <b> lounge access</b> & <b>real value</b> — all powered by smart comparison.
      </p>

    

      
      <div className="mt-9 flex flex-col sm:flex-row gap-4">
        <a
          href="/cards"
          className="inline-flex items-center justify-center gap-3 rounded-xl 
                     bg-gradient-to-r from-amber-400 to-orange-400 
                     px-8 py-4 text-base font-bold text-black 
                     shadow-xl shadow-amber-500/30 
                     hover:scale-[1.03] transition-all"
        >
          Explore Cards
          <span className="text-lg">→</span>
        </a>

        <a
          href="/compare"
          className="inline-flex items-center justify-center gap-2 rounded-xl 
                     border border-white/20 px-8 py-4 
                     text-base font-semibold text-white 
                     hover:bg-white/5 transition-all"
        >
          Smart Compare
        </a>
      </div>

      
      <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl">
        <Feature icon={IconCompare} label="AI Compare" />
        <Feature icon={IconRewards} label="Best Rewards" />
        <Feature icon={IconCashback} label="High Cashback" />
        <Feature icon={IconSecure} label="Secure Data" />
      </div>
    </div>

   

<div className="hidden lg:flex justify-center relative -translate-y-18">

  <div className="absolute -top-10 left-10 w-[280px] h-[180px] 
                  rounded-2xl bg-white/5 border border-white/10 
                  backdrop-blur-lg rotate-[-6deg]" />

  <div className="absolute top-20 right-4 w-[260px] h-[160px] 
                  rounded-2xl bg-white/5 border border-white/10 
                  backdrop-blur-lg rotate-[8deg]" />

  <div className="relative w-[380px] rounded-[30px] 
                  border border-amber-400/40 
                  bg-gradient-to-br from-amber-400/30 to-sky-400/10 
                  p-7 backdrop-blur-xl 
                  shadow-2xl shadow-amber-500/40 
                  animate-float">

    <div className="text-xs font-bold text-amber-300 mb-4 tracking-widest">
      PREMIUM CREDIT CARD
    </div>

    <div className="h-12 rounded-lg bg-white/10 mb-10" />

    <div className="flex justify-between items-center mb-6">
      <span className="text-white font-semibold tracking-widest">
        •••• 2486
      </span>
      <span className="text-sky-300 font-bold text-lg">
        CredSpy
      </span>
    </div>

    <div className="grid grid-cols-3 gap-4 text-center text-sm">
      <div className="rounded-xl bg-white/5 p-3">
        <div className="text-white font-bold">5%</div>
        <div className="text-slate-400 text-xs">Cashback</div>
      </div>
      <div className="rounded-xl bg-white/5 p-3">
        <div className="text-white font-bold">4X</div>
        <div className="text-slate-400 text-xs">Rewards</div>
      </div>
      <div className="rounded-xl bg-white/5 p-3">
        <div className="text-white font-bold">₹0</div>
        <div className="text-slate-400 text-xs">Joining</div>
      </div>
    </div>
  </div>


<div className="absolute top-6 right-6 floating delay-0 icon-bubble">
  <IconCreditCard className="w-8 h-8 text-amber-300" />
</div>

<div className="absolute top-1/2 right-4 -translate-y-1/2 floating delay-200 icon-bubble">
  <IconRewards className="w-8 h-8 text-sky-300" />
</div>

<div className="absolute bottom-6 left-6 floating delay-400 icon-bubble">
  <IconCompare className="w-8 h-8 text-emerald-300" />
</div>

<div className="absolute top-1/2 left-4 -translate-y-1/2 floating delay-600 icon-bubble">
  <IconSecure className="w-8 h-8 text-purple-300" />
</div>




</div>



  </div>
</section>
  */}


<section className="relative overflow-hidden border-b border-[var(--credspy-border)] pt-14 pb-20">

  {/* ================= BACKGROUND ================= */}
  <div className="absolute inset-0 bg-[var(--credspy-bg)]" />

  {/* Animated radial lights */}
  <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-amber-500/20 rounded-full blur-[140px] animate-pulse" />
  <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-sky-500/20 rounded-full blur-[140px] animate-pulse" />

  {/* Floating particles */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {Array.from({ length: 15 }).map((_, i) => (
      <div
        key={i}
        className={`absolute w-1.5 h-1.5 bg-white/20 rounded-full animate-[float_${Math.random() * 3 + 2}s_ease-in-out_infinite]`}
        style={{
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 2}s`,
        }}
      />
    ))}
  </div>

  <div className="relative z-10 max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

    {/* ================= LEFT ================= */}
    <div className="space-y-6">

      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 text-amber-300 text-xs font-semibold backdrop-blur-md">
        <span className="h-2 w-2 bg-amber-400 rounded-full animate-ping" />
        Smart Credit Card Platform
      </div>

      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight">
        <span className="block text-white drop-shadow-2xl">
          Find the Right
        </span>
        <span className="block bg-gradient-to-r from-amber-400 via-orange-400 to-sky-400 
                         bg-[length:200%_200%] animate-[gradientMove_6s_ease_infinite]
                         bg-clip-text text-transparent">
          Credit Card Faster
        </span>
      </h1>

      <p className="text-lg text-slate-300 max-w-lg leading-relaxed">
        Compare India’s top credit cards for cashback, rewards,
        travel perks & zero hidden charges — all in one place.
      </p>

      <div className="flex gap-4 pt-2">
        <a
          href="/cards"
          className="relative inline-flex items-center justify-center rounded-xl px-7 py-3.5 font-semibold text-black bg-gradient-to-r from-amber-400 to-orange-400 shadow-xl shadow-amber-500/30 hover:scale-[1.07] hover:shadow-amber-400/60 transition-all duration-300"
        >
          Explore Cards →
        </a>

        <a
          href="/compare"
          className="inline-flex items-center justify-center rounded-xl px-7 py-3.5 font-semibold text-white border border-white/20 backdrop-blur-md hover:bg-white/5 transition-all duration-300"
        >
          Compare Now
        </a>
      </div>

      <div className="flex items-center gap-8 text-sm text-slate-400 pt-4">
        <span><b className="text-white">200+</b> Cards</span>
        <span><b className="text-white">50+</b> Banks</span>
        <span><b className="text-white">4.9★</b> Rating</span>
      </div>
    </div>

    {/* ================= RIGHT ================= */}
    <div className="hidden lg:flex justify-center perspective-[1200px]">

      <div className="relative w-[350px] group transform transition-transform duration-700 hover:rotate-y-6 hover:-rotate-x-3">

        {/* Glow */}
        <div className="absolute inset-0 bg-amber-400/20 blur-[120px] rounded-full animate-pulse" />

        {/* Shining sweep effect */}
        <div className="absolute -inset-[2px] rounded-[30px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 animate-[shine_2s_linear_infinite]" />

        {/* Main Premium Card */}
        <div className="relative rounded-[28px] border border-white/15 bg-white/5 backdrop-blur-2xl p-6 shadow-[0_25px_100px_rgba(251,191,36,0.45)] hover:shadow-[0_35px_120px_rgba(251,191,36,0.6)] transition-all duration-500">

          <div className="text-xs font-bold text-amber-300 mb-5 tracking-widest animate-pulse">
            PREMIUM CARD
          </div>

          <div className="h-10 bg-white/10 rounded-lg mb-8 animate-pulse" />

          <div className="flex justify-between items-center mb-6">
            <span className="text-white tracking-widest text-sm">•••• 2486</span>
            <span className="text-sky-300 font-bold">CredSpy</span>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center text-xs">
            <div className="rounded-lg bg-white/5 p-3 hover:bg-white/10 transition">
              <div className="text-white font-bold animate-bounce">5%</div>
              <div className="text-slate-400 text-[11px]">Cashback</div>
            </div>
            <div className="rounded-lg bg-white/5 p-3 hover:bg-white/10 transition">
              <div className="text-white font-bold animate-bounce">4X</div>
              <div className="text-slate-400 text-[11px]">Rewards</div>
            </div>
            <div className="rounded-lg bg-white/5 p-3 hover:bg-white/10 transition">
              <div className="text-white font-bold animate-bounce">₹0</div>
              <div className="text-slate-400 text-[11px]">Joining</div>
            </div>
          </div>

        </div>

        {/* ================= Floating Premium Icons ================= */}
        <div className="absolute -top-6 -left-6 animate-bounce">
          <CreditCard className="w-6 h-6 text-amber-400 drop-shadow-xl" />
        </div>

        <div className="absolute -bottom-6 -right-6 animate-pulse">
          <Star className="w-6 h-6 text-sky-400 drop-shadow-xl" />
        </div>

        <div className="absolute top-1/2 -right-10 animate-bounce delay-200">
          <ShieldCheck className="w-6 h-6 text-emerald-400 drop-shadow-xl" />
        </div>

        <div className="absolute top-4 left-1/2 -translate-x-1/2 animate-spin-slow opacity-50">
          <div className="w-3 h-3 bg-amber-400 rounded-full shadow-lg" />
        </div>

      </div>

    </div>
  </div>
</section>







      {/* <section className="relative border-b border-[var(--credspy-border)] bg-gradient-to-b from-[var(--credspy-surface)]/80 to-[var(--credspy-bg)] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
            {[
              { value: '500+', label: 'Cards', icon: '📊' },
              { value: '50+', label: 'Banks', icon: '🏦' },
              { value: '24/7', label: 'Updated', icon: '⚡' },
              { value: '50K+', label: 'Users', icon: '👥' },
            ].map((item, i) => (
              <div key={i} className="group text-center">
                <p className="text-3xl sm:text-4xl font-black text-transparent bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text">{item.value}</p>
                <p className="mt-2 text-xs sm:text-sm font-semibold text-[var(--credspy-muted)] group-hover:text-white transition">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     
      <section className="relative py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">Simple & Transparent</h2>
            <p className="mt-4 text-lg text-[var(--credspy-muted)] max-w-2xl mx-auto">Just three steps to find your perfect credit card</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              { 
                step: '01', 
                title: 'Compare Cards', 
                desc: 'Browse 500+ cards with detailed comparisons of fees, rewards, and benefits.',
                color: 'amber',
                icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
                to: '/compare'
              },
              { 
                step: '02', 
                title: 'Read Reviews', 
                desc: 'Get expert insights and user reviews to make the right choice.',
                color: 'sky',
                icon: 'M13 10V3L4 14h7v7l9-11h-7z',
                to: '/banks'
              },
              { 
                step: '03', 
                title: 'Apply Instantly', 
                desc: 'Apply directly through our secure links with exclusive benefits.',
                color: 'emerald',
                icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
                to: '/cards'
              },
            ].map((item, i) => (
              <Link
                key={i} 
                to={item.to}
                className={`group relative rounded-2xl border-2 p-8 transition-all duration-300 cursor-pointer hover:-translate-y-1 ${ 
                  item.color === 'amber'
                    ? 'border-amber-500/30 bg-gradient-to-br from-amber-500/10 to-amber-500/5 hover:border-amber-500/60 hover:bg-amber-500/15 hover:shadow-lg hover:shadow-amber-500/20'
                    : item.color === 'sky'
                    ? 'border-sky-500/30 bg-gradient-to-br from-sky-500/10 to-sky-500/5 hover:border-sky-500/60 hover:bg-sky-500/15 hover:shadow-lg hover:shadow-sky-500/20'
                    : 'border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/60 hover:bg-emerald-500/15 hover:shadow-lg hover:shadow-emerald-500/20'
                }`}
              >
                <span className={`text-6xl font-black opacity-20 ${ 
                  item.color === 'amber' ? 'text-amber-400' : item.color === 'sky' ? 'text-sky-400' : 'text-emerald-400'
                }`}>{item.step}</span>
                
                <div className={`mt-4 flex h-14 w-14 items-center justify-center rounded-xl transition-all ${ 
                  item.color === 'amber'
                    ? 'bg-amber-500/25 text-amber-400 group-hover:bg-amber-500/40'
                    : item.color === 'sky'
                    ? 'bg-sky-500/25 text-sky-400 group-hover:bg-sky-500/40'
                    : 'bg-emerald-500/25 text-emerald-400 group-hover:bg-emerald-500/40'
                }`}>
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                </div>
                
                <h3 className="mt-6 text-xl font-bold text-white group-hover:text-amber-300 transition">{item.title}</h3>
                <p className="mt-3 text-sm text-[var(--credspy-muted)] leading-relaxed">{item.desc}</p>
                
                <div className={`mt-6 h-1 w-12 rounded-full ${ 
                  item.color === 'amber' ? 'bg-amber-500/60' : item.color === 'sky' ? 'bg-sky-500/60' : 'bg-emerald-500/60'
                } group-hover:w-20 transition-all duration-300`} />
              </Link>
            ))}
          </div>
        </div>
      </section>
 */}


<section className="relative border-y border-white/5 
                    bg-gradient-to-b from-[#0f172a] to-[#0b1220] 
                    py-10 sm:py-12">

  
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute -top-20 left-1/2 -translate-x-1/2 
                    w-[500px] h-[200px] bg-amber-500/10 
                    blur-3xl rounded-full" />
  </div>

  <div className="relative mx-auto max-w-6xl px-6">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">

      {[
        { value: '500+', label: 'Active Credit Cards', icon: '📊' },
        { value: '50+', label: 'Partner Banks', icon: '🏦' },
        { value: '24/7', label: 'Live Updates', icon: '⚡' },
        { value: '50K+', label: 'Happy Users', icon: '👥' },
      ].map((item, i) => (
        <div key={i} className="group relative text-center">

          {/* glass card */}
          <div className="absolute inset-0 rounded-2xl 
                          bg-white/5 backdrop-blur-md 
                          border border-white/10 
                          opacity-0 group-hover:opacity-100 
                          transition duration-300" />

          <div className="relative py-6 px-4">
            <div className="text-xl mb-2 opacity-80">{item.icon}</div>

            <p className="text-3xl sm:text-4xl font-extrabold 
                          bg-gradient-to-r from-amber-400 to-amber-300 
                          text-transparent bg-clip-text">
              {item.value}
            </p>

            <p className="mt-1 text-xs sm:text-sm 
                          text-gray-400 group-hover:text-white 
                          transition">
              {item.label}
            </p>
          </div>
        </div>
      ))}

    </div>
  </div>
</section>
     


<section className="relative py-16">

  {/* background glow */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-10 left-1/2 -translate-x-1/2 
                    w-[600px] h-[300px] bg-amber-500/10 
                    blur-3xl rounded-full" />
  </div>

  <div className="relative mx-auto max-w-6xl px-6">

    {/* Header */}
    <div className="text-center mb-12">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl 
                     font-black text-white tracking-tight">
        Simple. Transparent. Powerful.
      </h2>

      <p className="mt-4 text-gray-400 max-w-xl mx-auto">
        Just three intelligent steps to discover your perfect credit card match.
      </p>
    </div>

    {/* Steps */}
    <div className="grid md:grid-cols-3 gap-6">

      {[
        { 
          step: '01', 
          title: 'Compare Cards', 
          desc: 'Explore detailed fee breakdowns, rewards, eligibility & hidden charges.',
          color: 'amber',
          icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2'
        },
        { 
          step: '02', 
          title: 'Read Insights', 
          desc: 'Expert reviews and real user feedback for confident decisions.',
          color: 'sky',
          icon: 'M13 10V3L4 14h7v7l9-11h-7z'
        },
        { 
          step: '03', 
          title: 'Apply Securely', 
          desc: 'Instant application through encrypted & trusted partner links.',
          color: 'emerald',
          icon: 'M9 12l2 2 4-4'
        },
      ].map((item, i) => (
        <div
          key={i}
          className="group relative rounded-3xl p-8 
                     bg-white/5 backdrop-blur-md 
                     border border-white/10 
                     hover:border-amber-400/40
                     transition-all duration-500 
                     hover:-translate-y-2"
        >

          {/* number background */}
          <span className="absolute top-6 right-6 text-6xl 
                           font-black text-white/5 select-none">
            {item.step}
          </span>

          {/* icon */}
          <div className="w-14 h-14 flex items-center justify-center 
                          rounded-2xl bg-gradient-to-br 
                          from-amber-400/20 to-amber-600/10 
                          text-amber-400 mb-6 
                          group-hover:scale-110 transition">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
            </svg>
          </div>

          <h3 className="text-xl font-bold text-white 
                         group-hover:text-amber-300 transition">
            {item.title}
          </h3>

          <p className="mt-3 text-sm text-gray-400 leading-relaxed">
            {item.desc}
          </p>

          {/* animated line */}
          <div className="mt-6 h-1 w-12 bg-amber-400/60 
                          rounded-full group-hover:w-24 
                          transition-all duration-500" />
        </div>
      ))}

    </div>
  </div>
</section>



<section className="relative py-20 sm:py-24 lg:py-32 border-t border-[var(--credspy-border)] overflow-hidden">

  {/* Floating Animated Shapes */}
  <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-amber-500/10 blur-[140px] rounded-full animate-blob pointer-events-none" />
  <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-sky-500/10 blur-[140px] rounded-full animate-blob animation-delay-2000 pointer-events-none" />

  <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

    {/* Header */}
    <div className="text-center mb-14 lg:mb-20">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold 
                     bg-gradient-to-r from-white via-amber-200 to-white 
                     bg-clip-text text-transparent tracking-tight animate-fade-in-up">
        Latest Credit Cards
      </h2>
      <p className="mt-5 text-base sm:text-lg text-[var(--credspy-muted)] max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
        Discover the newest and most rewarding credit cards from India's top banks.
      </p>
      <div className="mt-6 h-1 w-24 mx-auto bg-gradient-to-r from-amber-400 to-amber-600 rounded-full animate-fade-in-up animation-delay-400" />
    </div>

    {featured.length > 0 ? (
      <>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featured.slice(0, 12).map((card, i) => {
            const approvalScore = card.ratingAvg
              ? Math.min(95, Math.round(card.ratingAvg * 20))
              : 78;
            const isPremium = card.annual_fee_text?.toLowerCase().includes("₹") && !card.annual_fee_text?.includes("0");
            const isTrending = card.ratingAvg >= 4.3;

            return (
              <Link
                key={card._id}
                to={`/cards/${card._id}`}
                className="group relative rounded-3xl overflow-hidden
                           border border-white/10
                           bg-gradient-to-br from-white/5 to-white/[0.02]
                           backdrop-blur-xl
                           transition-all duration-500 hover:-translate-y-6 hover:scale-105
                           hover:shadow-[0_40px_90px_-20px_rgba(251,191,36,0.45)]
                           hover:border-amber-500/40 animate-fade-in-up animation-delay-{i*100}"
              >

                {/* Premium Glow Border */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100
                                transition duration-700
                                bg-gradient-to-r from-amber-500/25 via-purple-500/10 to-sky-500/25 blur-2xl animate-pulse" />

                {/* Badges */}
                <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
                  {isTrending && (
                    <span className="px-3 py-1 text-[10px] font-bold rounded-full
                                     bg-emerald-500/20 text-emerald-400
                                     border border-emerald-400/40 animate-bounce">
                      🔥 Trending
                    </span>
                  )}
                  {isPremium && (
                    <span className="px-3 py-1 text-[10px] font-bold rounded-full
                                     bg-purple-500/20 text-purple-400
                                     border border-purple-400/40 animate-bounce animation-delay-150">
                      👑 Premium
                    </span>
                  )}
                </div>

                {/* Card Image */}
                {card.image ? (
                  <div className="relative overflow-hidden rounded-t-3xl">
                    <div className="aspect-[16/10]">
                      <img
                        src={proxiedImage(card.image)}
                        alt={card.title}
                        className="h-full w-full object-cover transition-transform duration-1000 ease-in-out
                                   group-hover:scale-110 group-hover:rotate-1 group-hover:translate-y-1"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t
                                    from-black/80 via-black/30 to-transparent animate-fade-in" />
                  </div>
                ) : (
                  <div className="aspect-[16/10] bg-gradient-to-br from-amber-500/20 to-sky-500/20 rounded-t-3xl" />
                )}

                {/* Card Content */}
                <div className="relative p-6 flex flex-col space-y-2">

                  {/* Bank + Rating */}
                  <div className="flex justify-between items-center text-xs mb-2">
                    <span className="text-amber-400 font-semibold truncate">
                      {card.bank || "Top Bank"}
                    </span>
                    {card.ratingAvg && (
                      <span className="text-amber-400 font-bold animate-pulse">
                        ★ {card.ratingAvg}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-lg text-white group-hover:text-amber-300
                                 transition-colors line-clamp-2 animate-fade-in-up">
                    {card.title}
                  </h3>

                  {/* Quick Stats */}
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px]">
                    <div className="bg-white/5 rounded-lg py-2 hover:bg-white/10 transition animate-pulse">
                      <div className="font-bold text-white">{card.reward_conversion_rate || "Std"}</div>
                      <div className="text-slate-400">Rewards</div>
                    </div>
                    <div className="bg-white/5 rounded-lg py-2 hover:bg-white/10 transition animate-pulse animation-delay-100">
                      <div className="font-bold text-white">{card.annual_fee_text || "₹0"}</div>
                      <div className="text-slate-400">Fee</div>
                    </div>
                    <div className="bg-white/5 rounded-lg py-2 hover:bg-white/10 transition animate-pulse animation-delay-200">
                      <div className="font-bold text-white">{card.interestRate || "Low"}</div>
                      <div className="text-slate-400">APR</div>
                    </div>
                  </div>

                  {/* Approval Meter */}
                  <div className="mt-5">
                    <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                      <span>Approval</span>
                      <span>{approvalScore}%</span>
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                      <div
                        className="h-2 bg-gradient-to-r from-emerald-400 to-emerald-600
                                   transition-all duration-1000 animate-pulse"
                        style={{ width: `${approvalScore}%` }}
                      />
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <span className="inline-flex items-center gap-2
                                     text-sm font-semibold text-amber-400
                                     group-hover:gap-3 transition-all duration-300 animate-bounce">
                      View Details
                      <svg
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                              d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>

                </div>
              </Link>
            );
          })}
        </div>

        {/* Explore All CTA */}
        <div className="mt-16 text-center animate-fade-in-up">
          <Link
            to="/cards"
            className="relative inline-flex items-center gap-3 
                       px-10 py-4 text-base font-semibold 
                       rounded-full
                       bg-gradient-to-r from-amber-500 to-amber-600
                       hover:from-amber-400 hover:to-amber-500
                       text-black shadow-xl
                       hover:shadow-amber-500/50
                       transition-all duration-500 animate-bounce"
          >
            Explore All Cards
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </>
    ) : (
      <div className="rounded-3xl border border-dashed border-white/10 
                      bg-white/[0.02] py-24 text-center animate-fade-in-up">
        <p className="text-[var(--credspy-muted)]">
          No cards available yet
        </p>
      </div>
    )}
  </div>

  {/* Tailwind Animations */}
  <style>
    {`
      @keyframes blob {
        0%, 100% { transform: translate(0px, 0px) scale(1); }
        33% { transform: translate(30px, -20px) scale(1.1); }
        66% { transform: translate(-20px, 30px) scale(0.9); }
      }
      .animate-blob { animation: blob 8s infinite; }
      .animation-delay-2000 { animation-delay: 2s; }
      @keyframes fade-in-up {
        0% { opacity: 0; transform: translateY(20px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      .animate-fade-in-up { animation: fade-in-up 1s ease forwards; }
      .animation-delay-100 { animation-delay: 0.1s; }
      .animation-delay-200 { animation-delay: 0.2s; }
      .animation-delay-400 { animation-delay: 0.4s; }
    `}
  </style>
</section>





{/* 
<section className="relative py-20 sm:py-24 lg:py-32 border-t border-[var(--credspy-border)] overflow-hidden">

  
  <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-amber-500/10 blur-[140px] rounded-full pointer-events-none" />
  <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-sky-500/10 blur-[140px] rounded-full pointer-events-none" />

  <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

  
    <div className="text-center mb-14 lg:mb-20">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold 
                     bg-gradient-to-r from-white via-amber-200 to-white 
                     bg-clip-text text-transparent tracking-tight">
        Latest Credit Cards
      </h2>

      <p className="mt-5 text-base sm:text-lg text-[var(--credspy-muted)] max-w-2xl mx-auto">
        Discover the newest and most rewarding credit cards from India's top banks.
      </p>

      <div className="mt-6 h-1 w-24 mx-auto bg-gradient-to-r from-amber-400 to-amber-600 rounded-full" />
    </div>

    {featured.length > 0 ? (
      <>
      
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        


{featured.slice(0, 12).map((card, i) => {

  const approvalScore = card.ratingAvg
    ? Math.min(95, Math.round(card.ratingAvg * 20))
    : 78;

  const isPremium = card.annual_fee_text?.toLowerCase().includes("₹") && !card.annual_fee_text?.includes("0");
  const isTrending = card.ratingAvg >= 4.3;

  return (
    <Link
      key={card._id}
      to={`/cards/${card._id}`}
      className="group relative rounded-3xl overflow-hidden
                 border border-white/10
                 bg-gradient-to-br from-white/5 to-white/[0.02]
                 backdrop-blur-xl
                 transition-all duration-500
                 hover:-translate-y-4
                 hover:shadow-[0_30px_80px_-15px_rgba(251,191,36,0.35)]
                 hover:border-amber-500/40"
    >

    
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100
                      transition duration-700
                      bg-gradient-to-r from-amber-500/20 via-transparent to-sky-500/20 blur-xl" />

     
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">

        {isTrending && (
          <span className="px-3 py-1 text-[10px] font-bold rounded-full
                           bg-emerald-500/20 text-emerald-400
                           border border-emerald-400/40">
            🔥 Trending
          </span>
        )}

        {isPremium && (
          <span className="px-3 py-1 text-[10px] font-bold rounded-full
                           bg-purple-500/20 text-purple-400
                           border border-purple-400/40">
            👑 Premium
          </span>
        )}

      </div>

     
      {card.image ? (
        <div className="relative overflow-hidden">
          <div className="aspect-[16/10]">
            <img
              src={proxiedImage(card.image)}
              alt={card.title}
              className="h-full w-full object-cover
                         transition-transform duration-700
                         group-hover:scale-110"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t
                          from-black/80 via-black/30 to-transparent" />
        </div>
      ) : (
        <div className="aspect-[16/10] bg-gradient-to-br from-amber-500/20 to-sky-500/20" />
      )}

     
      <div className="relative p-6 flex flex-col">

       
        <div className="flex justify-between items-center text-xs mb-2">
          <span className="text-amber-400 font-semibold truncate">
            {card.bank || "Top Bank"}
          </span>

          {card.ratingAvg && (
            <span className="text-amber-400 font-bold">
              ★ {card.ratingAvg}
            </span>
          )}
        </div>

        <h3 className="font-bold text-lg text-white
                       group-hover:text-amber-300
                       transition line-clamp-2">
          {card.title}
        </h3>

        
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px]">

          <div className="bg-white/5 rounded-lg py-2">
            <div className="font-bold text-white">
              {card.reward_conversion_rate || "Std"}
            </div>
            <div className="text-slate-400">Rewards</div>
          </div>

          <div className="bg-white/5 rounded-lg py-2">
            <div className="font-bold text-white">
              {card.annual_fee_text || "₹0"}
            </div>
            <div className="text-slate-400">Fee</div>
          </div>

          <div className="bg-white/5 rounded-lg py-2">
            <div className="font-bold text-white">
              {card.interestRate || "Low"}
            </div>
            <div className="text-slate-400">APR</div>
          </div>

        </div>

       
        <div className="mt-5">
          <div className="flex justify-between text-[11px] text-slate-400 mb-1">
            <span>Approval</span>
            <span>{approvalScore}%</span>
          </div>

          <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
            <div
              className="h-2 bg-gradient-to-r from-emerald-400 to-emerald-600
                         transition-all duration-1000"
              style={{ width: `${approvalScore}%` }}
            />
          </div>
        </div>

       
        <div className="mt-6 pt-4 border-t border-white/10">
          <span className="inline-flex items-center gap-2
                           text-sm font-semibold text-amber-400
                           group-hover:gap-3 transition-all duration-300">
            View Details
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>

      </div>
    </Link>
  );
})}



        </div>

       
        <div className="mt-16 text-center">
          <Link
            to="/cards"
            className="relative inline-flex items-center gap-3 
                       px-10 py-4 text-base font-semibold 
                       rounded-full
                       bg-gradient-to-r from-amber-500 to-amber-600
                       hover:from-amber-400 hover:to-amber-500
                       text-black shadow-xl
                       hover:shadow-amber-500/40
                       transition-all duration-300"
          >
            Explore All Cards
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </>
    ) : (
      <div className="rounded-3xl border border-dashed border-white/10 
                      bg-white/[0.02] py-24 text-center">
        <p className="text-[var(--credspy-muted)]">
          No cards available yet
        </p>
      </div>
    )}
  </div>
</section>

 */}




      {/* CATEGORIES */}
      {/* {categories.length > 0 && (
        <section className="relative border-t border-[var(--credspy-border)] bg-gradient-to-b from-transparent to-[var(--credspy-surface)]/50 py-16 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white text-center mb-4">Browse by Category</h2>
            <p className="text-center text-lg text-[var(--credspy-muted)] mb-12 max-w-2xl mx-auto">Find cards that match your needs</p>
            
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  to={`/cards?category=${cat._id}`}
                  className="group flex items-center gap-3 px-5 sm:px-6 py-3 sm:py-4 rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] hover:border-amber-500/50 hover:bg-amber-500/10 transition-all duration-300"
                >
                  {cat.icon && <img src={proxiedImage(cat.icon)} alt="" className="h-5 w-5 sm:h-6 sm:w-6 rounded-lg object-contain" />}
                  <span className="font-semibold text-white text-sm sm:text-base group-hover:text-amber-300">{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )} */}

      {categories.length > 0 && (
  <section className="relative py-16">

    {/* background glow */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 
                      w-[700px] h-[300px] bg-amber-500/10 
                      blur-3xl rounded-full" />
    </div>

    <div className="relative mx-auto max-w-6xl px-6">

      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
          Browse by Category
        </h2>
        <p className="mt-3 text-gray-400 max-w-xl mx-auto">
          Discover cards tailored for travel, shopping, rewards & more.
        </p>
      </div>

      {/* Category Cards */}
      <div className="flex flex-wrap justify-center gap-4">

        {categories.map((cat) => (
          <Link
            key={cat._id}
            to={`/cards?category=${cat._id}`}
            className="group relative overflow-hidden 
                       px-6 py-4 rounded-2xl 
                       bg-white/5 backdrop-blur-lg 
                       border border-white/10 
                       hover:border-amber-400/40
                       transition-all duration-500 
                       hover:-translate-y-1"
          >

            {/* hover glow */}
            <div className="absolute inset-0 bg-gradient-to-r 
                            from-amber-400/0 via-amber-400/10 to-amber-400/0
                            opacity-0 group-hover:opacity-100 
                            transition duration-500" />

            <div className="relative flex items-center gap-3">

              {cat.icon && (
                <img
                  src={proxiedImage(cat.icon)}
                  alt=""
                  className="h-6 w-6 rounded-lg object-contain 
                             group-hover:scale-110 transition"
                />
              )}

              <span className="font-semibold text-white 
                               group-hover:text-amber-300 transition">
                {cat.name}
              </span>
            </div>

          </Link>
        ))}

      </div>
    </div>
  </section>
)}

      {/* WHY CREDSPY */}
      {/* <section className="relative py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">Why CredSpy?</h2>
            <p className="mt-4 text-lg text-[var(--credspy-muted)] max-w-2xl mx-auto">We make credit card selection simple and transparent</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              { title: '✓ Unbiased', desc: 'Compare cards from all banks without any bias or hidden agendas.' },
              { title: '✓ Updated', desc: 'Rates, rewards, and offers updated daily to reflect current data.' },
              { title: '✓ Secure', desc: 'Apply securely through verified affiliate links with extra benefits.' },
            ].map((item, i) => (
              <div key={i} className="rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-8 hover:border-amber-500/40 transition-all duration-300">
                <h3 className="text-xl font-bold text-amber-400">{item.title}</h3>
                <p className="mt-3 text-[var(--credspy-muted)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}


<section className="relative py-16">

  {/* soft background glow */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 
                    w-[800px] h-[300px] bg-amber-500/10 
                    blur-3xl rounded-full" />
  </div>

  <div className="relative mx-auto max-w-6xl px-6">

    {/* Header */}
    <div className="text-center mb-12">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
        Why CredSpy?
      </h2>
      <p className="mt-4 text-gray-400 max-w-xl mx-auto">
        Transparency, trust & intelligence — built for smarter decisions.
      </p>
    </div>

    {/* Feature Grid */}
    <div className="grid md:grid-cols-3 gap-6">

      {[
        { 
          title: 'Unbiased Comparisons', 
          desc: 'Compare cards from all major banks with zero manipulation or hidden promotions.',
          icon: '⚖️'
        },
        { 
          title: 'Real-Time Updates', 
          desc: 'Annual fees, joining bonuses & reward structures refreshed daily.',
          icon: '⚡'
        },
        { 
          title: 'Secure Applications', 
          desc: 'Encrypted & verified affiliate links with exclusive benefits.',
          icon: '🔒'
        },
      ].map((item, i) => (
        <div
          key={i}
          className="group relative p-8 rounded-3xl 
                     bg-white/5 backdrop-blur-md 
                     border border-white/10
                     hover:border-amber-400/40
                     transition-all duration-500 
                     hover:-translate-y-2"
        >

          {/* glow overlay */}
          <div className="absolute inset-0 opacity-0 
                          group-hover:opacity-100 
                          bg-gradient-to-br from-amber-400/10 to-transparent
                          rounded-3xl transition duration-500" />

          <div className="relative">

            <div className="text-3xl mb-5">{item.icon}</div>

            <h3 className="text-xl font-bold text-white 
                           group-hover:text-amber-300 transition">
              {item.title}
            </h3>

            <p className="mt-3 text-gray-400 leading-relaxed">
              {item.desc}
            </p>

            <div className="mt-6 h-1 w-12 bg-amber-400/60 
                            rounded-full group-hover:w-24 
                            transition-all duration-500" />
          </div>

        </div>
      ))}

    </div>
  </div>
</section>


      {/* TESTIMONIALS */}
      {/* {testimonials.length > 0 && (
        <section className="relative border-t border-[var(--credspy-border)] bg-gradient-to-b from-[var(--credspy-surface)]/50 to-[var(--credspy-bg)] py-16 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">What People Say</h2>
              <p className="mt-4 text-lg text-[var(--credspy-muted)] max-w-2xl mx-auto">Real feedback from our community</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {testimonials.slice(0, 3).map((t) => (
                <div key={t._id} className="rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-8 hover:border-amber-500/40 transition-all duration-300">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>{i < (t.rating || 5) ? '★' : '☆'}</span>
                    ))}
                  </div>
                  <p className="mt-4 text-[var(--credspy-text)] leading-relaxed italic">&ldquo;{t.content}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-4">
                    {t.image ? (
                      <img src={proxiedImage(t.image)} alt="" className="h-12 w-12 rounded-full object-cover" />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/20 font-bold text-amber-400">{t.name?.charAt(0) || '?'}</div>
                    )}
                    <div>
                      <p className="font-bold text-white">{t.name}</p>
                      {(t.role || t.company) && <p className="text-xs text-[var(--credspy-muted)]">{[t.role, t.company].filter(Boolean).join(' · ')}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )} */}

      {testimonials.length > 0 && (
  <section className="relative py-20">

    {/* soft glow */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 
                      w-[700px] h-[300px] bg-amber-500/10 
                      blur-3xl rounded-full" />
    </div>

    <div className="relative mx-auto max-w-6xl px-6">

      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
          What People Say
        </h2>
        <p className="mt-4 text-gray-400 max-w-xl mx-auto">
          Trusted by thousands of smart credit card users.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {testimonials.slice(0, 3).map((t) => (
          <div
            key={t._id}
            className="group relative p-8 rounded-3xl 
                       bg-white/5 backdrop-blur-xl 
                       border border-white/10
                       hover:border-amber-400/40
                       transition-all duration-500 
                       hover:-translate-y-2"
          >

            {/* glow hover */}
            <div className="absolute inset-0 opacity-0 
                            group-hover:opacity-100 
                            bg-gradient-to-br from-amber-400/10 to-transparent
                            rounded-3xl transition duration-500" />

            <div className="relative">

              {/* stars */}
              <div className="flex gap-1 text-amber-400 text-lg">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>{i < (t.rating || 5) ? '★' : '☆'}</span>
                ))}
              </div>

              <p className="mt-5 text-gray-300 leading-relaxed italic">
                “{t.content}”
              </p>

              <div className="mt-8 flex items-center gap-4">

                {t.image ? (
                  <img
                    src={proxiedImage(t.image)}
                    alt=""
                    className="h-12 w-12 rounded-full object-cover 
                               ring-2 ring-amber-400/40"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center 
                                  rounded-full bg-amber-500/20 
                                  font-bold text-amber-400">
                    {t.name?.charAt(0) || '?'}
                  </div>
                )}

                <div>
                  <p className="font-bold text-white">{t.name}</p>
                  {(t.role || t.company) && (
                    <p className="text-xs text-gray-400">
                      {[t.role, t.company].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>

              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  </section>
)}

      {/* FAQ */}
      {/* {faqs.length > 0 && (
        <section className="relative border-t border-[var(--credspy-border)] py-16 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">Frequently Asked</h2>
              <p className="mt-4 text-lg text-[var(--credspy-muted)] max-w-2xl mx-auto">Quick answers to common questions</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {faqs.slice(0, 6).map((faq) => (
                <div key={faq._id} className="rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-6 hover:border-amber-500/40 transition-all duration-300">
                  <h3 className="font-bold text-white text-sm sm:text-base">{faq.question}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-[var(--credspy-muted)] line-clamp-3">{faq.answer}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <Link to="/about#faq" className="inline-flex items-center gap-2 font-semibold text-amber-400 hover:text-amber-300 transition">
                View All FAQs
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>
          </div>
        </section>
      )} */}

{faqs.length > 0 && (
  <section className="relative py-20">

    <div className="mx-auto max-w-5xl px-6">

      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
          Frequently Asked
        </h2>
        <p className="mt-4 text-gray-400 max-w-xl mx-auto">
          Everything you need to know before applying.
        </p>
      </div>

      <div className="space-y-4">

        {faqs.slice(0, 6).map((faq, index) => (
          <details
            key={faq._id}
            className="group rounded-2xl border border-white/10 
                       bg-white/5 backdrop-blur-lg 
                       p-6 transition-all duration-300 
                       hover:border-amber-400/40"
          >
            <summary className="cursor-pointer list-none 
                                 flex justify-between items-center 
                                 font-semibold text-white">

              {faq.question}

              <span className="transition group-open:rotate-180">
                ▼
              </span>
            </summary>

            <p className="mt-4 text-gray-400 text-sm leading-relaxed">
              {faq.answer}
            </p>
          </details>
        ))}

      </div>

      <div className="mt-10 text-center">
        <Link
          to="/about#faq"
          className="inline-flex items-center gap-2 
                     text-amber-400 font-semibold 
                     hover:text-amber-300 transition"
        >
          View All FAQs →
        </Link>
      </div>

    </div>
  </section>
)}



      {/* CTA + NEWSLETTER */}
      {/* <section className="relative border-t border-[var(--credspy-border)] overflow-hidden py-12 sm:py-16 lg:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/15 via-amber-500/5 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_100%_at_50%_0%,rgba(245,158,11,0.2),transparent_70%)]" />
        
        <div className="relative mx-auto max-w-2xl px-4 sm:px-6 text-center">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/40 bg-amber-500/10 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs sm:text-sm font-semibold text-amber-400">Weekly Newsletter</span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white">Get the Best Offers</h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--credspy-muted)]">New cards, exclusive deals & comparison tips in your inbox</p>
          
          <div className="mt-6 sm:mt-8">
            <NewsletterForm />
          </div>
        </div>
      </section> */}


<section className="relative py-20 overflow-hidden">

  {/* layered glow */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 
                    w-[800px] h-[350px] bg-amber-500/15 
                    blur-3xl rounded-full" />
  </div>

  <div className="relative mx-auto max-w-3xl px-6 text-center">

    <div className="inline-flex items-center gap-2 
                    px-5 py-2 rounded-full 
                    border border-amber-400/40 
                    bg-amber-400/10 backdrop-blur-md mb-6">
      <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
      <span className="text-sm font-semibold text-amber-400">
        Weekly Newsletter
      </span>
    </div>

    <h2 className="text-3xl sm:text-4xl font-black text-white">
      Get the Best Credit Card Deals
    </h2>

    <p className="mt-4 text-gray-400 max-w-lg mx-auto">
      New launches, hidden benefits & insider comparisons — straight to your inbox.
    </p>

    <div className="mt-8">
      <NewsletterForm />
    </div>

  </div>
</section>


      {/* FOOTER AD */}
     
<div className="mx-auto max-w-5xl px-4 my-12">
  <div className="relative overflow-hidden rounded-xl
                  border border-white/10
                  bg-white/[0.02] backdrop-blur-sm
                  shadow-md transition-all duration-300">

    <div className="min-h-[100px] sm:min-h-[120px] lg:min-h-[140px]
                    flex items-center justify-center p-4">
      <AdSlot slot="footer" />
    </div>

  </div>
</div>


    </div>
  );
}





function Feature({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
      <Icon className="w-6 h-6 text-amber-300" />
      <span className="text-sm font-semibold text-white">{label}</span>
    </div>
  );
}
