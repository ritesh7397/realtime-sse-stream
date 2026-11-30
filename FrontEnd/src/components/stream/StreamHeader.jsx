import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { StreamStatusBadge } from "../StreamStatusBadge";

export function StreamHeader({
    activeChannel = "Flights",
    totalEvents = 0,
    bufferSize = 0,
    maxBuffer = 100,
    throughput = "0.0",
    status = "idle",
    onReconnect,
}) {
    return (
        <div className="space-y-4 mb-6">
            {/* Top Navbar / Branding */}
            <header className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-lg">
                        ⚡
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                            PulseStream Engine <span className="text-xs px-2 py-0.5 rounded bg-blue-950 text-blue-400 border border-blue-800 font-mono">v2.0</span>
                        </h1>
                        <p className="text-xs text-slate-400">SSE Monitoring & Debugging Dashboard</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <StreamStatusBadge status={status} />
                    <Button variant="outline" size="sm" onClick={onReconnect}>
                        Force Reconnect
                    </Button>
                </div>
            </header>

            {/* Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-slate-900/60">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Active Channel</p>
                    <p className="text-lg font-bold text-slate-100">{activeChannel} Stream</p>
                </Card>

                <Card className="bg-slate-900/60">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Total Received</p>
                    <p className="text-lg font-bold text-blue-400 font-mono">{totalEvents.toLocaleString()} <span className="text-xs text-slate-400 font-sans">events</span></p>
                </Card>

                <Card className="bg-slate-900/60">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Buffer Capacity</p>
                    <p className="text-lg font-bold text-purple-400 font-mono">
                        {bufferSize} <span className="text-xs text-slate-500 font-sans">/ {maxBuffer} max</span>
                    </p>
                </Card>

                <Card className="bg-slate-900/60">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Throughput</p>
                    <p className="text-lg font-bold text-emerald-400 font-mono">{throughput} <span className="text-xs text-slate-400 font-sans">msg/sec</span></p>
                </Card>
            </div>
        </div>
    );
}