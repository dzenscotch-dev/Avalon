"use client";

import { useEffect, useRef } from "react";

export function VisualizerPlaceholder({ label }: { label: string }) {
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = canvasRef.current;
    if (!node) return;

    const interval = setInterval(() => {
      node.style.backgroundPosition = `${Math.random() * 50}% ${Math.random() * 50}%`;
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card-surface glow-ring overflow-hidden relative">
      <div className="absolute inset-0 grid-overlay opacity-60" />
      <div
        ref={canvasRef}
        className="relative z-10 h-48 flex items-center justify-center text-center text-sm uppercase tracking-[0.3em] text-gray-300 bg-gradient-to-br from-primary-600/20 via-neutral-900 to-accent-500/20"
      >
        {label}
      </div>
    </div>
  );
}

export function LogoMark() {
  return (
    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-lg font-black text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_10px_25px_rgba(72,149,239,0.45)]">
      A
    </div>
  );
}
