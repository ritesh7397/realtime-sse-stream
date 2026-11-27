export function Badge({ children, variant = "default", className = "" }) {
  const variants = {
    default: "bg-slate-800 text-slate-300 border-slate-700",
    success: "bg-emerald-950/70 text-emerald-300 border-emerald-800/70",
    warning: "bg-amber-950/70 text-amber-300 border-amber-800/70",
    danger: "bg-rose-950/70 text-rose-300 border-rose-800/70",
    info: "bg-blue-950/70 text-blue-300 border-blue-800/70",
  };

  const selectedVariant = variants[variant] || variants.default;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${selectedVariant} ${className}`}
    >
      {children}
    </span>
  );
}