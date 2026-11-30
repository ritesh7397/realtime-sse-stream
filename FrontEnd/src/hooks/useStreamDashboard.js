import { useCallback, useMemo, useState } from "react";
import { SSE_ENDPOINTS } from "../config/sseEndpoints";
import { useSseStream } from "./useSseStream";
import { exportEventsAsCsv, exportEventsAsJson } from "../utils/exportEvents";

export const CHANNELS = [
  { id: "flights", label: "Flights", icon: "✈️" },
  { id: "clock", label: "Clock", icon: "⏱️" },
  { id: "store", label: "Store", icon: "🛒" },
];

const MAX_BUFFER = 100;

export function useStreamDashboard() {
  const [activeChannel, setActiveChannel] = useState("flights");
  const [searchQuery, setSearchQuery] = useState("");

  const currentChannel = useMemo(
    () => CHANNELS.find((ch) => ch.id === activeChannel) || CHANNELS[0],
    [activeChannel]
  );

  const streamUrl = SSE_ENDPOINTS[activeChannel] || "";

  const {
    events,
    status,
    totalEvents,
    throughput,
    isPaused,
    togglePause,
    clearEvents,
    reconnect,
  } = useSseStream(streamUrl, MAX_BUFFER);

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return events;

    return events.filter((item) => {
      const idMatch = String(item.id ?? "").toLowerCase().includes(query);
      const typeMatch = String(item.type ?? "").toLowerCase().includes(query);

      const payloadText =
        typeof item.data === "string"
          ? item.data
          : JSON.stringify(item.data || {});

      return idMatch || typeMatch || payloadText.toLowerCase().includes(query);
    });
  }, [events, searchQuery]);

  const selectChannel = (channelId) => {
    setActiveChannel(channelId);
    setSearchQuery("");
    clearEvents();
  };

  const handleExportJson = useCallback(() => {
    exportEventsAsJson(filteredEvents, activeChannel);
  }, [filteredEvents, activeChannel]);

  const handleExportCsv = useCallback(() => {
    exportEventsAsCsv(filteredEvents, activeChannel);
  }, [filteredEvents, activeChannel]);

  return {
    channels: CHANNELS,
    activeChannel,
    currentChannel,
    searchQuery,
    setSearchQuery,
    filteredEvents,
    eventsCount: events.length,
    maxBuffer: MAX_BUFFER,
    status,
    totalEvents,
    throughput,
    isPaused,
    togglePause,
    clearEvents,
    reconnect,
    selectChannel,
    exportJson: handleExportJson,
    exportCsv: handleExportCsv,
  };
}