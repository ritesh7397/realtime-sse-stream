import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

export function EventCard({ event }) {
  const [copied, setCopied] = useState(false);

  const payloadString =
    typeof event.data === "string"
      ? event.data
      : JSON.stringify(event.data, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(payloadString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getVariant = (eventType) => {
    if (eventType?.includes("flight")) return "info";
    if (eventType?.includes("clock") || eventType?.includes("tick")) return "warning";
    if (eventType?.includes("store")) return "success";
    return "default";
  };

  return (
    <Card className="bg-slate-900/80 hover:border-slate-700 transition-colors">
      <CardHeader className="pb-2 mb-2">
        <div className="flex items-center gap-2">
          <Badge variant={getVariant(event.type)}>
            {event.type || "message"}
          </Badge>
          <CardTitle className="text-xs font-mono normal-case text-slate-400">
            ID: {event.id}
          </CardTitle>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
          <span>🕒 {event.receivedAt}</span>
          {event.latencyMs && <span>⚡ {event.latencyMs}ms</span>}
          <Button variant="ghost" size="sm" onClick={handleCopy}>
            {copied ? "✓ Copied" : "📋 Copy JSON"}
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <pre className="text-xs font-mono bg-slate-950 border border-slate-800/80 rounded-lg p-3 text-emerald-300 overflow-x-auto scrollbar-thin">
          {payloadString}
        </pre>
      </CardContent>
    </Card>
  );
}