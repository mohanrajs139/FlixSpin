import { useMemo } from 'react';
import { Link, useOutletContext } from 'react-router-dom';

export default function LanguagePage() {
  const { languages, metaLoading } = useOutletContext();

  const sortedLanguages = useMemo(() => {
    const list = Array.isArray(languages) ? languages.slice() : [];
    return list.sort((a, b) =>
      String(a.english_name || a.name || '').localeCompare(String(b.english_name || b.name || ''))
    );
  }, [languages]);

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-50">Browse by language</h2>
          <p className="mt-1 text-sm text-slate-300">Pick a language to see recommendations.</p>
        </div>
        <span className="text-xs text-slate-400">{metaLoading ? 'Loading...' : ''}</span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {sortedLanguages.map((l) => (
          <Link
            key={l.iso_639_1}
            to={`/language/${l.iso_639_1}`}
            className="rounded-full border border-slate-700 bg-slate-950/40 px-3 py-1 text-sm text-slate-200 hover:bg-slate-800/40"
          >
            {l.english_name || l.name || l.iso_639_1}
          </Link>
        ))}
      </div>
    </section>
  );
}
