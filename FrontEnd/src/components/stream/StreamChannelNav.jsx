import { Button } from "../ui/Button";

export function StreamChannelNav({
  channels = [],
  activeChannel = "flights",
  onSelectChannel,
  searchQuery = "",
  onSearchChange,
  isPaused = false,
  onTogglePause,
  onClear,
  onExportJson,
  onExportCsv,
  canExport = false,
}) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-4">
      {/* Channel Switcher Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
        {channels.map((ch) => {
          const isActive = ch.id === activeChannel;
          return (
            <button
              key={ch.id}
              onClick={() => onSelectChannel(ch.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800"
              }`}
            >
              <span>{ch.icon}</span>
              <span>{ch.label}</span>
            </button>
          );
        })}
      </div>

      {/* Control Bar: Search & Actions */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 sm:flex-none">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter payload data..."
            className="w-full sm:w-64 bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          />
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs">
            🔍
          </span>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={onExportJson}
          disabled={!canExport}
        >
          JSON
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={onExportCsv}
          disabled={!canExport}
        >
          CSV
        </Button>

        <Button
          variant={isPaused ? "warning" : "secondary"}
          size="sm"
          onClick={onTogglePause}
        >
          {isPaused ? "▶ Resume" : "⏸ Pause"}
        </Button>

        <Button variant="outline" size="sm" onClick={onClear}>
          🗑 Clear
        </Button>
      </div>
    </div>
  );
}