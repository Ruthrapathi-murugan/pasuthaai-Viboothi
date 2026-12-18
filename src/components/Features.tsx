"use client";

import { motion } from "motion/react";
import { features } from "@/lib/content";
import { useSite } from "./Providers";
import { featureIcons } from "./Icons";
import { SectionHeading } from "./ui";

export function Features() {
  const { t } = useSite();

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="bg-texture-dark relative overflow-hidden py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading kicker={features.kicker} title={features.title} />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((f, i) => {
            const Icon = featureIcons[f.icon as keyof typeof featureIcons];
            return (
              <motion.article
                key={i}
                onPointerMove={onMove}
                initial={{ opacity: 0, y: 50, rotateX: 12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className="group border-gold-gradient relative overflow-hidden rounded-3xl p-8 [--card-bg:#062a06]"
                style={{ transformPerspective: 900 }}
              >
                {/* spotlight */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(350px_circle_at_var(--mx)_var(--my),rgba(245,197,66,0.16),transparent_60%)]" />
                <div className="relative">
                  <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600 text-forest-900 shadow-[0_10px_30px_-8px_rgba(245,197,66,0.6)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[8deg]">
                    <Icon className="h-8 w-8" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-display mt-6 text-2xl font-bold text-gold-200">{t(f.title)}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-ash/75">{t(f.body)}</p>
                </div>
                <span className="font-display absolute -right-2 -bottom-6 text-8xl font-black text-gold-400/[0.06] transition-colors group-hover:text-gold-400/10">
                  0{i + 1}
                </span>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
