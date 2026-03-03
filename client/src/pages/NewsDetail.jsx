// import { useState, useEffect } from 'react';
// import { useParams, Link } from 'react-router-dom';
// import { getNewsById } from '../api';
// import { proxiedImage } from '../utils/proxyImage';
// import AdSlot from '../components/AdSlot';
// import SeoHead from '../components/SeoHead';

// export default function NewsDetail() {
//   const { id } = useParams();
//   const [item, setItem] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!id) return;
//     getNewsById(id).then((r) => setItem(r.data)).catch(() => setItem(null)).finally(() => setLoading(false));
//   }, [id]);

//   if (loading) {
//     return <div className="flex min-h-[50vh] items-center justify-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-amber-500/30 border-t-amber-500" /></div>;
//   }
//   if (!item) {
//     return (
//       <div className="mx-auto max-w-7xl px-4 py-16 text-center">
//         <h2 className="text-xl font-semibold text-white">Not found</h2>
//         <Link to="/news" className="mt-4 inline-block text-amber-400 hover:underline">← News</Link>
//       </div>
//     );
//   }

//   return (
//     <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
//       <SeoHead title={item.title} description={item.summary || item.content || item.title} image={item.image} type="article" seoMeta={item.seoMeta} />
//       <div className="grid gap-8 lg:grid-cols-3">
//         <article className="lg:col-span-2 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] overflow-hidden">
//           {item.image && (
//             <div className="aspect-video bg-[var(--credspy-surface)]">
//               <img src={proxiedImage(item.image)} alt={item.title} className="h-full w-full object-cover" />
//             </div>
//           )}
//           <div className="p-6">
//             <p className="text-sm text-[var(--credspy-muted)]">{new Date(item.createdAt).toLocaleDateString()}{item.author && ` · ${item.author}`}</p>
//             <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{item.title}</h1>
//             <p className="mt-4 text-[var(--credspy-text)] whitespace-pre-wrap">{item.content || item.summary}</p>
//           </div>
//         </article>
//         <aside className="hidden lg:block">
//           <AdSlot slot="sidebar" />
//         </aside>
//       </div>
//     </div>
//   );
// }



import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getNewsById } from '../api';
import SeoHead from '../components/SeoHead';
import { Twitter, Facebook, Linkedin, Mail } from 'lucide-react';

export default function NewsDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getNewsById(id)
      .then((r) => setItem(r.data))
      .catch(() => setItem(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-amber-500/30 border-t-amber-500" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="text-xl font-semibold text-white">Not found</h2>
        <Link to="/news" className="mt-4 inline-block text-amber-400 hover:underline">
          ← Back to News
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <SeoHead
        title={item.title}
        description={item.summary || item.content || item.title}
        image={item.image}
        type="article"
        seoMeta={item.seoMeta}
      />

      {/* Hero Image */}
      {item.image && (
        <div className="rounded-3xl overflow-hidden mb-8 shadow-lg">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-80 object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      )}

      {/* Article Content */}
      <article className="bg-[var(--credspy-card)] border border-[var(--credspy-border)] rounded-3xl p-8 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6">
          <p className="text-sm text-[var(--credspy-muted)]">
            {new Date(item.createdAt).toLocaleDateString()}
            {item.author && ` · ${item.author}`}
          </p>

          {/* Share Buttons */}
          <div className="flex gap-3 mt-3 sm:mt-0">
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(item.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-amber-500/15 text-amber-400 rounded-full hover:bg-amber-500/25 transition"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-amber-500/15 text-amber-400 rounded-full hover:bg-amber-500/25 transition"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href={`https://www.linkedin.com/shareArticle?mini=true&url=${window.location.href}&title=${encodeURIComponent(item.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-amber-500/15 text-amber-400 rounded-full hover:bg-amber-500/25 transition"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:?subject=${encodeURIComponent(item.title)}&body=${window.location.href}`}
              className="p-2 bg-amber-500/15 text-amber-400 rounded-full hover:bg-amber-500/25 transition"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-6">{item.title}</h1>
        <p className="text-[var(--credspy-text)] leading-relaxed whitespace-pre-wrap">{item.content || item.summary}</p>

        {/* Newsletter / Lead CTA */}
        <div className="mt-12 bg-gradient-to-r from-amber-500/10 to-amber-500/5 border border-amber-500/25 rounded-2xl p-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <p className="text-[var(--credspy-text)] font-medium">
            Enjoyed this article? Subscribe to get the latest updates directly in your inbox.
          </p>
          <form className="flex gap-2 w-full sm:w-auto">
            <input
              type="email"
              placeholder="Your email"
              className="rounded-xl px-4 py-2 w-full text-black focus:outline-none"
            />
            <button type="submit" className="bg-amber-500 text-white rounded-xl px-4 py-2 hover:bg-amber-600 transition">
              Subscribe
            </button>
          </form>
        </div>

        <div className="mt-8 text-center">
          <Link to="/news" className="text-amber-400 hover:underline font-medium">
            ← Back to News
          </Link>
        </div>
      </article>
    </div>
  );
}