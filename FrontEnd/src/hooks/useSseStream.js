import { useEffect, useState } from "react";

export function useSseStream(url, maxEvents = 50) {
    const [events, setEvents] = useState([]);
    const [status, setStatus] = useState("idle");

    useEffect(() => {
        if (!url) {
            setStatus("idle");
            return;
        }

        setStatus("connecting");
        const source = new EventSource(url);

        source.onopen = () => {
            setStatus("open");
        };

        source.onmessage = (event) => {
            let parsedData = event.data;
            try {
                parsedData = JSON.parse(event.data);
            } catch {
                // Keep plain text or non-JSON payloads as strings
            }

            const item = {
                id: event.lastEventId || crypto.randomUUID(),
                receivedAt: new Date().toLocaleTimeString(),
                data: parsedData,
            };

            setEvents((prev) => [item, ...prev].slice(0, maxEvents));
        };

        source.onerror = () => {
            setStatus("reconnecting");
        };

        return () => {
            source.close();
            setStatus("closed");
        };
    }, [url, maxEvents]);

    return { events, status };
}