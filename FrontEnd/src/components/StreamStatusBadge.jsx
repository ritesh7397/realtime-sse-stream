const STATUS_STYLES = {
  idle: "bg-gray-100 text-gray-700",
  connecting: "bg-amber-100 text-amber-800 animate-pulse",
  open: "bg-emerald-100 text-emerald-800",
  reconnecting: "bg-orange-100 text-orange-800 animate-pulse",
  closed: "bg-red-100 text-red-800",
};

export function StreamStatusBadge({ status }) {
  const badgeStyle = STATUS_STYLES[status] || STATUS_STYLES.idle;

  return (
    <span
      className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${badgeStyle}`}
    >
      {status}
    </span>
  );
}