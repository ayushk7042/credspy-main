import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPostById } from '../api';
import { proxiedImage } from '../utils/proxyImage';
import AdSlot from '../components/AdSlot';
import SeoHead from '../components/SeoHead';

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getPostById(id).then((r) => setPost(r.data)).catch(() => setPost(null)).finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="flex min-h-[50vh] items-center justify-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-amber-500/30 border-t-amber-500" /></div>;
  }
  if (!post) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h2 className="text-xl font-semibold text-white">Not found</h2>
        <Link to="/blog" className="mt-4 inline-block text-amber-400 hover:underline">← Blog</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <SeoHead title={post.title} description={post.description || post.title} image={post.image} type="article" seoMeta={post.seoMeta} />
      <div className="grid gap-8 lg:grid-cols-3">
        <article className="lg:col-span-2 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] overflow-hidden">
          {post.image && (
            <div className="aspect-video bg-[var(--credspy-surface)]">
              <img src={proxiedImage(post.image)} alt={post.title} className="h-full w-full object-cover" />
            </div>
          )}
          <div className="p-6">
            <span className="text-sm text-amber-400/90">{post.category}</span>
            <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{post.title}</h1>
            <p className="mt-2 text-sm text-[var(--credspy-muted)]">{post.author} · {new Date(post.createdAt).toLocaleDateString()}</p>
            <p className="mt-4 text-[var(--credspy-text)] whitespace-pre-wrap">{post.description}</p>
          </div>
        </article>
        <aside className="hidden lg:block">
          <AdSlot slot="sidebar" />
        </aside>
      </div>
    </div>
  );
}
