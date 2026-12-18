"use client";

import { marquee } from "@/lib/content";
import { useSite } from "./Providers";
import { TilakMark } from "./ui";

function Row({ reverse = false, dark = false }: { reverse?: boolean; dark?: boolean }) {
  const { t } = useSite();
  const items = [...marquee, ...marquee];
  return (
    <div className="flex overflow-hidden">
      <div
        className="animate-marquee flex shrink-0 items-center gap-10 pr-10 whitespace-nowrap"
        style={{ animationDirection: reverse ? "reverse" : "normal" }}
      >
        {[...items, ...items].map((m, i) => (
          <span
            key={i}
            className={`font-display flex items-center gap-10 text-xl font-bold sm:text-2xl ${
              dark ? "text-forest-900" : "text-gold-200"
            }`}
          >
            {t(m)}
            <TilakMark className={`h-4 w-8 ${dark ? "text-forest-900" : "text-ash"}`} />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  return (
    <div className="relative z-10 -my-6 overflow-hidden py-6" aria-hidden="true">
      <div className="-rotate-2 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 py-3.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)]">
        <Row dark />
      </div>
      <div className="mt-[-52px] rotate-1 border-y border-gold-500/40 bg-forest-950 py-3.5 opacity-95">
        <Row reverse />
      </div>
    </div>
  );
}
