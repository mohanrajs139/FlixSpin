import { useMemo } from 'react';
import { Link, useOutletContext } from 'react-router-dom';

export default function GenrePage() {
  const { genres, metaLoading } = useOutletContext();

  const sortedGenres = useMemo(() => {
    const list = Array.isArray(genres) ? genres.slice() : [];
    return list.sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
  }, [genres]);

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-50">Browse by genre</h2>
          <p className="mt-1 text-sm text-slate-300">Pick a genre to see a full list of movies.</p>
        </div>
        <span className="text-xs text-slate-400">{metaLoading ? 'Loading...' : ''}</span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {sortedGenres.map((g) => (
          <Link
            key={g.id}
            to={`/genre/${g.id}`}
            className="rounded-full border border-slate-700 bg-slate-950/40 px-3 py-1 text-sm text-slate-200 hover:bg-slate-800/40"
          >
            {g.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
