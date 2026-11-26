import { useSseStream } from "../hooks/useSseStream";
import { StreamStatusBadge } from "./StreamStatusBadge";

export function LiveSseStream({ streamUrl, title = "SSE Event Feed" }) {
  const { events, status } = useSseStream(streamUrl);

  return (
    <section className="max-w-2xl mx-auto p-4">
      <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        <StreamStatusBadge status={status} />
      </div>

      {events.length === 0 ? (
        <p className="text-gray-500 text-sm">No events received yet.</p>
      ) : (
        <ul className="space-y-3">
          {events.map((item) => (
            <li
              key={item.id}
              className="border border-gray-200 rounded-lg p-3 bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-xs text-gray-400 mb-1">
                {item.receivedAt}
              </div>
              <pre className="text-sm font-mono bg-gray-50 p-2 rounded text-gray-800 whitespace-pre-wrap overflow-x-auto">
                {typeof item.data === "string"
                  ? item.data
                  : JSON.stringify(item.data, null, 2)}
              </pre>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}