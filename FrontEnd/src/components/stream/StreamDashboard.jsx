import { useStreamDashboard } from "../../hooks/useStreamDashboard";
import { StreamHeader } from "./StreamHeader";
import { StreamChannelNav } from "./StreamChannelNav";
import { EventFeed } from "./EventFeed";

export function StreamDashboard() {
  const {
    channels,
    activeChannel,
    currentChannel,
    searchQuery,
    setSearchQuery,
    filteredEvents,
    eventsCount,
    maxBuffer,
    status,
    totalEvents,
    throughput,
    isPaused,
    togglePause,
    clearEvents,
    reconnect,
    selectChannel,
    exportJson,
    exportCsv,
  } = useStreamDashboard();

  return (
    <div className="max-w-6xl mx-auto">
      <StreamHeader
        activeChannel={currentChannel.label}
        totalEvents={totalEvents}
        bufferSize={eventsCount}
        maxBuffer={maxBuffer}
        throughput={throughput}
        status={status}
        onReconnect={reconnect}
      />

      <StreamChannelNav
        channels={channels}
        activeChannel={activeChannel}
        onSelectChannel={selectChannel}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isPaused={isPaused}
        onTogglePause={togglePause}
        onClear={clearEvents}
        onExportJson={exportJson}
        onExportCsv={exportCsv}
        canExport={filteredEvents.length > 0}
      />

      <EventFeed events={filteredEvents} isPaused={isPaused} />
    </div>
  );
}