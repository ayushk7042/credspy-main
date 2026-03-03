// import { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { getNews } from '../api';
// import { proxiedImage } from '../utils/proxyImage';
// import AdSlot from '../components/AdSlot';
// import SkeletonCard from '../components/SkeletonCard';

// export default function News() {
//   const [news, setNews] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     getNews().then((r) => setNews(r.data || [])).finally(() => setLoading(false));
//   }, []);

//   return (
//     <div className="overflow-hidden">
//       <section className="page-hero relative py-20 lg:py-28 overflow-hidden">
//         <div className="absolute inset-0 bg-mesh opacity-60" />
//         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--credspy-bg)]" />
//         <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <nav className="flex items-center gap-2 text-sm text-[var(--credspy-muted)] mb-8">
//             <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
//             <span className="text-[var(--credspy-muted)]/50">/</span>
//             <span className="text-amber-400/90 font-medium">News</span>
//           </nav>
//           <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl animate-fade-in">News & Updates</h1>
//           <p className="mt-5 max-w-2xl text-lg text-[var(--credspy-muted)] leading-relaxed">Latest from the credit card world. Stay informed.</p>
//         </div>
//       </section>
//     <div className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-10 sm:px-6 lg:px-8">
//       <div className="min-w-0 flex-1">
//         {loading ? (
//           <div className="mt-8 grid gap-6 sm:grid-cols-2">
//             {[...Array(4)].map((_, i) => <SkeletonCard key={i} type="blog" />)}
//           </div>
//         ) : news.length === 0 ? (
//           <div className="card-glass rounded-2xl py-24 text-center border border-[var(--credspy-border)]">
//             <p className="text-[var(--credspy-muted)] text-lg">No news yet.</p>
//           </div>
//         ) : (
//           <div className="mt-8 grid gap-6 sm:grid-cols-2">
//             {news.map((item, i) => (
//               <Link
//                 key={item._id}
//                 to={`/news/${item.slug || item._id}`}
//                 className="card-glass card-premium-hover group rounded-2xl overflow-hidden border border-[var(--credspy-border)] animate-scale-in"
//                 style={{ animationDelay: `${Math.min(i * 50, 300)}ms` }}
//               >
//                 {item.image ? (
//                   <div className="aspect-video overflow-hidden bg-[var(--credspy-surface)]">
//                     <img src={proxiedImage(item.image)} alt={item.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
//                   </div>
//                 ) : (
//                   <div className="aspect-video bg-gradient-to-br from-sky-500/15 to-transparent flex items-center justify-center">
//                     <svg className="h-12 w-12 text-sky-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>
//                   </div>
//                 )}
//                 <div className="p-6">
//                   <h2 className="font-semibold text-lg text-white transition group-hover:text-amber-400">{item.title}</h2>
//                   <p className="mt-2 line-clamp-2 text-sm text-[var(--credspy-muted)]">{item.summary}</p>
//                   <p className="mt-2 text-xs text-[var(--credspy-muted)]">{new Date(item.createdAt).toLocaleDateString()}</p>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         )}
//       </div>
//       <aside className="hidden w-72 shrink-0 lg:block">
//         <AdSlot slot="sidebar" />
//       </aside>
//     </div>
//     </div>
//   );
// }


import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getNews } from '../api';
import { proxiedImage } from '../utils/proxyImage';
import SkeletonCard from '../components/SkeletonCard';

export default function News() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNews().then((r) => setNews(r.data || [])).finally(() => setLoading(false));
  }, []);

  return (
    <div className="overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-60 animate-fade-in-slow" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--credspy-bg)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex justify-center gap-2 text-sm text-[var(--credspy-muted)] mb-4">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <span className="text-[var(--credspy-muted)]/50">/</span>
            <span className="text-amber-400/90 font-medium">News</span>
          </nav>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl animate-fade-in">News & Updates</h1>
          <p className="mt-5 max-w-2xl mx-auto text-lg text-[var(--credspy-muted)] leading-relaxed">
            Latest from the credit card world. Stay informed and explore premium updates.
          </p>
        </div>
      </section>

      {/* News Grid */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} type="blog" />)}
          </div>
        ) : news.length === 0 ? (
          <div className="card-glass rounded-3xl py-24 text-center border border-[var(--credspy-border)] shadow-lg">
            <p className="text-[var(--credspy-muted)] text-lg">No news available at the moment.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
            {news.map((item, i) => (
              <Link
                key={item._id}
                to={`/news/${item.slug || item._id}`}
                className="card-glass group rounded-3xl overflow-hidden border border-[var(--credspy-border)] shadow-xl hover:shadow-amber-500/40 transition-all duration-500 transform hover:-translate-y-1 hover:scale-105"
                style={{ animationDelay: `${Math.min(i * 50, 300)}ms` }}
              >
                {item.image ? (
                  <div className="aspect-video overflow-hidden bg-[var(--credspy-surface)] rounded-t-3xl">
                    <img
                      src={proxiedImage(item.image)}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-gradient-to-br from-sky-500/10 to-transparent flex items-center justify-center rounded-t-3xl">
                    <svg className="h-12 w-12 text-sky-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  </div>
                )}
                <div className="p-6">
                  <h2 className="font-semibold text-lg text-white group-hover:text-amber-400 transition">{item.title}</h2>
                  <p className="mt-2 line-clamp-3 text-sm text-[var(--credspy-muted)]">{item.summary}</p>
                  <p className="mt-3 text-xs text-[var(--credspy-muted)]">{new Date(item.createdAt).toLocaleDateString()}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}