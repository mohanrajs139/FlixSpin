export default function FilterPanel({
  genres,
  languages,
  filters,
  setFilters,
  onSpin,
  spinning,
  metaLoading,
  onReloadMeta
}) {
  const disabled = spinning || metaLoading;

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 shadow-xl backdrop-blur">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-50">Filters</h3>
          <p className="mt-1 text-xs text-slate-400">Narrow the pool, then spin.</p>
        </div>

        <button
          type="button"
          onClick={() => setFilters({ genre: '', language: '', year: '', minRating: '', maxRating: '' })}
          disabled={disabled}
          className="rounded-lg px-2 py-1 text-xs text-slate-300 hover:bg-slate-800/60 disabled:opacity-50"
        >
          Reset
        </button>
      </div>

      <div className="mt-4 grid gap-4">
        <label className="grid gap-1">
          <span className="text-xs font-medium text-slate-300">Genre</span>
          <select
            value={filters.genre}
            onChange={(e) => setFilters((f) => ({ ...f, genre: e.target.value }))}
            disabled={disabled}
            className="h-10 rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none ring-0 focus:border-slate-600 disabled:opacity-50"
          >
            <option value="">Any</option>
            {genres.map((g) => (
              <option key={g.id} value={String(g.id)}>
                {g.name}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1">
          <span className="text-xs font-medium text-slate-300">Year</span>
          <input
            type="number"
            min={1900}
            max={new Date().getFullYear() + 1}
            step={1}
            inputMode="numeric"
            placeholder="Any"
            value={filters.year}
            onChange={(e) => setFilters((f) => ({ ...f, year: e.target.value }))}
            disabled={disabled}
            className="h-10 rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none focus:border-slate-600 disabled:opacity-50"
          />
        </label>

        <label className="grid gap-1">
          <span className="text-xs font-medium text-slate-300">Language</span>
          <select
            value={filters.language}
            onChange={(e) => setFilters((f) => ({ ...f, language: e.target.value }))}
            disabled={disabled}
            className="h-10 rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none ring-0 focus:border-slate-600 disabled:opacity-50"
          >
            <option value="">Any</option>
            {languages.map((l) => (
              <option key={l.iso_639_1} value={l.iso_639_1}>
                {l.english_name || l.name || l.iso_639_1}
              </option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="grid gap-1">
            <span className="text-xs font-medium text-slate-300">Min rating</span>
            <input
              type="number"
              min={0}
              max={10}
              step={0.5}
              inputMode="decimal"
              placeholder="0"
              value={filters.minRating}
              onChange={(e) => setFilters((f) => ({ ...f, minRating: e.target.value }))}
              disabled={disabled}
              className="h-10 rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none focus:border-slate-600 disabled:opacity-50"
            />
          </label>

          <label className="grid gap-1">
            <span className="text-xs font-medium text-slate-300">Max rating</span>
            <input
              type="number"
              min={0}
              max={10}
              step={0.5}
              inputMode="decimal"
              placeholder="10"
              value={filters.maxRating}
              onChange={(e) => setFilters((f) => ({ ...f, maxRating: e.target.value }))}
              disabled={disabled}
              className="h-10 rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none focus:border-slate-600 disabled:opacity-50"
            />
          </label>
        </div>

        <div className="grid gap-3">
          <button
            type="button"
            onClick={onSpin}
            disabled={spinning || metaLoading}
            className="h-11 rounded-xl bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-4 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {spinning ? 'Spinning...' : 'Spin'}
          </button>

          <button
            type="button"
            onClick={onReloadMeta}
            disabled={spinning}
            className="h-10 rounded-xl border border-slate-700 bg-slate-950/40 px-4 text-sm font-medium text-slate-200 hover:bg-slate-800/40 disabled:opacity-60"
          >
            {metaLoading ? 'Loading filters...' : 'Reload filters'}
          </button>
        </div>
      </div>
    </section>
  );
}
