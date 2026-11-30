function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function escapeCsvCell(value) {
  const raw = value === null || value === undefined ? "" : String(value);
  // Neutralize spreadsheet formula injection (=, +, -, @, tab, CR)
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

function buildTimestamp() {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

export function exportEventsAsJson(events, channelId = "stream") {
  const payload = JSON.stringify(events, null, 2);
  const blob = new Blob([payload], { type: "application/json;charset=utf-8" });
  triggerDownload(blob, `sse-${channelId}-${buildTimestamp()}.json`);
}

export function exportEventsAsCsv(events, channelId = "stream") {
  const headers = ["id", "type", "receivedAt", "data"];
  const rows = events.map((item) => {
    const serializedData =
      typeof item.data === "string"
        ? item.data
        : JSON.stringify(item.data ?? {});

    return [
      escapeCsvCell(item.id),
      escapeCsvCell(item.type),
      escapeCsvCell(item.receivedAt),
      escapeCsvCell(serializedData),
    ].join(",");
  });

  const csvContent = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
  triggerDownload(blob, `sse-${channelId}-${buildTimestamp()}.csv`);
}