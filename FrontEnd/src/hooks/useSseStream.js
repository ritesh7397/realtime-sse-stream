import { useCallback, useEffect, useRef, useState } from "react";

export function useSseStream(url, maxEvents = 100) {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState("idle");
  const [totalEvents, setTotalEvents] = useState(0);
  const [throughput, setThroughput] = useState("0.0");
  const [isPaused, setIsPaused] = useState(false);
  const [connectionNonce, setConnectionNonce] = useState(0);

  const isPausedRef = useRef(isPaused);
  const pausedQueueRef = useRef([]);
  const timestampsRef = useRef([]);

  useEffect(() => {
    isPausedRef.current = isPaused;
    if (!isPaused && pausedQueueRef.current.length > 0) {
      const queued = pausedQueueRef.current;
      pausedQueueRef.current = [];
      setEvents((prev) => [...queued, ...prev].slice(0, maxEvents));
    }
  }, [isPaused, maxEvents]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      timestampsRef.current = timestampsRef.current.filter((t) => now - t <= 5000);
      const rate = (timestampsRef.current.length / 5).toFixed(1);
      setThroughput(rate);
    }, 500);

    return () => clearInterval(interval);
  }, []);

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

    const handlePayload = (eventData, lastId, eventType = "message") => {
      const receivedAtMs = Date.now();
      timestampsRef.current.push(receivedAtMs);
      setTotalEvents((prev) => prev + 1);

      let parsedData = eventData;
      try {
        parsedData = JSON.parse(eventData);
      } catch {
        // Keep raw text string if not valid JSON
      }

      const item = {
        id: lastId || crypto.randomUUID(),
        type: eventType !== "message" ? eventType : (parsedData?.event || parsedData?.type || "update"),
        receivedAt: new Date(receivedAtMs).toLocaleTimeString(),
        data: parsedData,
      };

      if (isPausedRef.current) {
        pausedQueueRef.current = [item, ...pausedQueueRef.current].slice(0, maxEvents);
        return;
      }

      setEvents((prev) => [item, ...prev].slice(0, maxEvents));
    };

    source.onmessage = (event) => {
      handlePayload(event.data, event.lastEventId, "message");
    };

    // Specific event topics emitted by Sondahub APIs
    const customEvents = [
      "tick",
      "clock",
      "board",
      "bookings",
      "orders",
      "inventory",
      "flight",
      "flights",
      "store",
      "update",
    ];

    customEvents.forEach((eventName) => {
      source.addEventListener(eventName, (event) => {
        handlePayload(event.data, event.lastEventId, eventName);
      });
    });

    source.onerror = () => {
      setStatus("reconnecting");
    };

    return () => {
      source.close();
      setStatus("closed");
    };
  }, [url, maxEvents, connectionNonce]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  const clearEvents = useCallback(() => {
    pausedQueueRef.current = [];
    setEvents([]);
  }, []);

  const reconnect = useCallback(() => {
    setConnectionNonce((prev) => prev + 1);
  }, []);

  return {
    events,
    status,
    totalEvents,
    throughput,
    isPaused,
    togglePause,
    clearEvents,
    reconnect,
  };
}