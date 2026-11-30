export function Button({
    children,
    onClick,
    variant = "primary",
    size = "md",
    disabled = false,
    className = "",
    type = "button",
}) {
    const baseStyles =
        "inline-flex items-center justify-center font-medium rounded-lg transition-all focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary:
            "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 focus:ring-blue-500/50",
        secondary:
            "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 focus:ring-slate-600",
        outline:
            "bg-transparent hover:bg-slate-800 text-slate-300 border border-slate-700 focus:ring-slate-600",
        ghost:
            "bg-transparent hover:bg-slate-800/60 text-slate-400 hover:text-slate-200 focus:ring-slate-600",
        danger:
            "bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 focus:ring-rose-500/30",
        warning:
            "bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 focus:ring-amber-500/30",
    };

    const sizes = {
        sm: "px-2.5 py-1 text-xs",
        md: "px-3.5 py-1.5 text-xs",
        lg: "px-4 py-2 text-sm",
    };

    const selectedVariant = variants[variant] || variants.primary;
    const selectedSize = sizes[size] || sizes.md;

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${selectedVariant} ${selectedSize} ${className}`}
        >
            {children}
        </button>
    );
}