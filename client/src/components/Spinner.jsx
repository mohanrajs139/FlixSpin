export default function Spinner({ label = 'Loading...' }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300/30 border-t-slate-100" />
      <span className="text-sm text-slate-300">{label}</span>
    </div>
  );
}
