import { useState, useEffect } from 'react';
import { getAllReviews, deleteReview } from '../../api';

export default function AdminReviews() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => { setLoading(true); getAllReviews().then((r) => setList(r.data || [])).catch(() => setList([])).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this review?')) return;
    try { await deleteReview(id); load(); } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Reviews</h1>
      <p className="mt-1 text-sm text-[var(--credspy-muted)]">User reviews for cards. Delete if inappropriate.</p>
      {loading ? (
        <div className="mt-6 flex justify-center"><div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-500/30 border-t-amber-500" /></div>
      ) : (
        <div className="mt-6 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-[var(--credspy-border)]"><th className="p-4 text-white">Card</th><th className="p-4 text-white">User</th><th className="p-4 text-white">Rating</th><th className="p-4 text-white">Comment</th><th className="p-4 text-white">Actions</th></tr></thead>
            <tbody>
              {list.map((r) => (
                <tr key={r._id} className="border-b border-[var(--credspy-border)]">
                  <td className="p-4 text-[var(--credspy-text)]">{r.card?.title || r.card || '—'}</td>
                  <td className="p-4 text-[var(--credspy-muted)]">{r.username}</td>
                  <td className="p-4 text-amber-500">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</td>
                  <td className="p-4 text-[var(--credspy-muted)] max-w-xs truncate">{r.comment}</td>
                  <td className="p-4"><button type="button" onClick={() => handleDelete(r._id)} className="text-red-400 hover:underline">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && <p className="p-6 text-center text-[var(--credspy-muted)]">No reviews yet.</p>}
        </div>
      )}
    </div>
  );
}
