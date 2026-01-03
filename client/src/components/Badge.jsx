export default function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-600/60 bg-slate-800/60 px-2.5 py-1 text-xs text-slate-200">
      {children}
    </span>
  );
}
