import React from "react";
import { EventCard } from "./EventCard";

export function EventFeed({ events = [], isPaused = false }) {
  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(events, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `sse-events-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-4">
      {/* Stream Status Bar & Export Action */}
      <div className="flex items-center justify-between px-1 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          {isPaused && (
            <span className="inline-flex items-center gap-1 text-amber-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              Stream Paused (Buffering)
            </span>
          )}
        </div>
        {events.length > 0 && (
          <button
            onClick={handleExportJson}
            className="hover:text-slate-200 transition-colors font-mono cursor-pointer"
          >
            📥 Export JSON
          </button>
        )}
      </div>

      {/* Feed List */}
      {events.length === 0 ? (
        <div className="border border-dashed border-slate-800 rounded-xl p-12 text-center bg-slate-900/30">
          <p className="text-slate-400 text-sm font-medium mb-1">
            No events match your current view
          </p>
          <p className="text-slate-500 text-xs">
            Waiting for live payloads from the stream...
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {events.map((evt) => (
            <EventCard key={evt.id} event={evt} />
          ))}
        </div>
      )}
    </div>
  );
}