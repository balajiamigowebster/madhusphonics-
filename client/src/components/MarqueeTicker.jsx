import React from "react";
import { Sparkles } from "lucide-react";

export default function MarqueeTicker({ items = [] }) {
  if (!items.length) return null;
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden bg-ink text-ivory py-3.5 border-y border-white/10">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {doubled.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 px-6 text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-saffron shrink-0" />
            <span className="text-ivory/95">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
