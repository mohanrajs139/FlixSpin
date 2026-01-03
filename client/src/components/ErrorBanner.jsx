export default function ErrorBanner({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-100">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm leading-relaxed">{message}</p>

        {onDismiss ? (
          <button
            type="button"
            onClick={onDismiss}
            className="shrink-0 rounded-lg px-2 py-1 text-xs text-red-100/90 hover:bg-red-500/10"
          >
            Dismiss
          </button>
        ) : null}
      </div>
    </div>
  );
}
