import { useState } from 'react';
import { bulkImportCards } from '../../api';

export default function AdminBulkImport() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) { setError('Select an Excel file'); return; }
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const { data } = await bulkImportCards(fd);
      setResult(data);
      setFile(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Import failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Bulk Import Cards</h1>
      <p className="mt-2 text-sm text-[var(--credspy-muted)]">
        Upload an Excel (.xlsx) file. Headers must match: title, category, bank, fees, applyLink, description, image, rewards, benefits, offers, interestRate, isFeatured, order.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 rounded-2xl border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-6 space-y-4 max-w-xl">
        <div>
          <label className="block text-sm font-medium text-[var(--credspy-muted)] mb-1">Excel File (.xlsx)</label>
          <input
            type="file"
            accept=".xlsx,.xls"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full rounded-xl border border-[var(--credspy-border)] bg-[var(--credspy-surface)] px-4 py-2 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-amber-500 file:text-black file:font-semibold"
          />
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        {result && (
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-4 text-sm">
            <p className="text-emerald-400 font-semibold">{result.message}</p>
            <p className="text-[var(--credspy-muted)] mt-1">Success: {result.success} | Failed: {result.failed}</p>
            {result.details?.failed?.length > 0 && (
              <details className="mt-3">
                <summary className="cursor-pointer text-amber-400">View failed rows</summary>
                <ul className="mt-2 space-y-1 text-xs">
                  {result.details.failed.map((f, i) => (
                    <li key={i}>Row {f.row}: {f.reason}</li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        )}
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Importing...' : 'Import Cards'}
        </button>
      </form>
    </div>
  );
}
