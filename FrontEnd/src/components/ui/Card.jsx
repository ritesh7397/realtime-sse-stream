export function Card({ children, className = "" }) {
    return (
        <div
            className={`bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl ${className}`}
        >
            {children}
        </div>
    );
}

export function CardHeader({ children, className = "" }) {
    return (
        <div
            className={`flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80 ${className}`}
        >
            {children}
        </div>
    );
}

export function CardTitle({ children, className = "" }) {
    return (
        <h3 className={`text-sm font-semibold text-slate-200 uppercase tracking-wider ${className}`}>
            {children}
        </h3>
    );
}

export function CardContent({ children, className = "" }) {
    return <div className={className}>{children}</div>;
}