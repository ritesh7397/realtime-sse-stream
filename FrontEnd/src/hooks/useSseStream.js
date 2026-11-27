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

        const handlePayload = (eventData, lastId) => {
            let parsedData = eventData;
            try {
                parsedData = JSON.parse(eventData);
            } catch {
                // Keep plain text strings if JSON parsing fails
            }

            const item = {
                id: lastId || crypto.randomUUID(),
                receivedAt: new Date().toLocaleTimeString(),
                data: parsedData,
            };

            setEvents((prev) => [item, ...prev].slice(0, maxEvents));
        };

        // Standard default SSE messages
        source.onmessage = (event) => {
            handlePayload(event.data, event.lastEventId);
        };

        // Listen for custom named SSE events emitted by public APIs (e.g., sondahub)
        const customEvents = ["tick", "clock", "flight", "store", "update"];
        customEvents.forEach((eventName) => {
            source.addEventListener(eventName, (event) => {
                handlePayload(event.data, event.lastEventId);
            });
        });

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