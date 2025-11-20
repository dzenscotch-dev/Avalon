"use client";

import { useEffect, useState } from "react";
import { commandments, pickRandomCommandment } from "@/lib/commandments";

export function CommandmentQuote() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(pickRandomCommandment(commandments.length));
    const id = setInterval(() => setIndex(pickRandomCommandment(commandments.length)), 5500);
    return () => clearInterval(id);
  }, []);

  const quote = commandments[index];

  return (
    <div className="card-surface glow-ring p-6 space-y-3">
      <p className="text-xs uppercase tracking-[0.3em] text-primary-400">Заповедь</p>
      <p className="text-lg font-semibold text-gray-50">{quote.text}</p>
      <p className="text-sm text-gray-400">{quote.source}</p>
    </div>
  );
}
