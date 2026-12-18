"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { contact, showcase } from "@/lib/content";
import { useSite } from "./Providers";
import { SectionHeading } from "./ui";

function Callout({
  progress,
  range,
  side,
  index,
  title,
  body,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  side: "left" | "right";
  index: number;
  title: string;
  body: string;
}) {
  const opacity = useTransform(progress, [range[0], range[0] + 0.06, range[1] - 0.04, range[1]], [0, 1, 1, 0.35]);
  const x = useTransform(progress, [range[0], range[0] + 0.08], [side === "left" ? -40 : 40, 0]);
  return (
    <motion.div
      style={{ opacity, x }}
      className={`border-gold-gradient rounded-2xl p-5 backdrop-blur [--card-bg:rgba(3,26,3,0.85)] ${
        side === "right" ? "lg:text-left" : "lg:text-right"
      }`}
    >
      <p className="font-display text-sm font-bold text-kumkum">0{index + 1}</p>
      <h3 className="font-display mt-1 text-xl font-bold text-gold-200">{title}</h3>
      <p className="mt-2 text-ash/75">{body}</p>
    </motion.div>
  );
}

export function JarShowcase() {
  const { t } = useSite();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const rotateY = useTransform(scrollYProgress, [0.25, 0.65], [0, 180]);
  const scale = useTransform(scrollYProgress, [0, 0.25, 0.65, 1], [0.85, 1, 1, 0.92]);
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.6, 0.25]);
  const labelFront = useTransform(scrollYProgress, [0.35, 0.45], [1, 0]);
  const labelBack = useTransform(scrollYProgress, [0.45, 0.55], [0, 1]);
  const gstOpacity = useTransform(scrollYProgress, [0.7, 0.8], [0, 1]);

  const pts = showcase.points;

  return (
    <section ref={ref} className="bg-texture relative h-[320vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-5 pt-16">
        <motion.div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(245,197,66,0.45),transparent_45%)]"
          style={{ opacity: glow }}
        />

        <SectionHeading kicker={showcase.kicker} title={showcase.title} />

        <div className="relative mt-8 grid w-full max-w-6xl items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <div className="hidden flex-col gap-6 lg:flex">
            <Callout progress={scrollYProgress} range={[0.08, 0.95]} side="left" index={0} title={t(pts[0].title)} body={t(pts[0].body)} />
            <Callout progress={scrollYProgress} range={[0.3, 0.95]} side="left" index={1} title={t(pts[1].title)} body={t(pts[1].body)} />
          </div>

          <div className="mx-auto" style={{ perspective: 1400 }}>
            <motion.div
              className="relative h-[46vh] max-h-[460px] min-h-[320px] aspect-[1/1.95]"
              style={{ rotateY, scale, transformStyle: "preserve-3d" }}
            >
              {[
                { src: "/images/jar-tall-front.webp", back: false, alt: t({ ta: "ஜாடி முன்புறம்", en: "Jar front" }) },
                { src: "/images/jar-tall-back.webp", back: true, alt: t({ ta: "ஜாடி பின்புறம்", en: "Jar back" }) },
              ].map((f) => (
                <div
                  key={f.src}
                  className="arch absolute inset-0 overflow-hidden border-[3px] border-gold-400 bg-ash shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]"
                  style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: f.back ? "rotateY(180deg)" : undefined }}
                >
                  <Image src={f.src} alt={f.alt} fill sizes="260px" className="object-cover" />
                </div>
              ))}
            </motion.div>
            <div className="relative mt-5 h-6 text-center text-sm font-bold tracking-[0.25em] text-gold-200 uppercase">
              <motion.span className="absolute inset-0" style={{ opacity: labelFront }}>
                {t({ ta: "முன்புறம் • தமிழ்", en: "Front • Tamil" })}
              </motion.span>
              <motion.span className="absolute inset-0" style={{ opacity: labelBack }}>
                {t({ ta: "பின்புறம் • ஆங்கிலம்", en: "Back • English" })}
              </motion.span>
            </div>
          </div>

          <div className="hidden flex-col gap-6 lg:flex">
            <Callout progress={scrollYProgress} range={[0.55, 0.98]} side="right" index={2} title={t(pts[2].title)} body={t(pts[2].body)} />
            <motion.div
              style={{ opacity: gstOpacity }}
              className="rounded-2xl border border-dashed border-gold-400/40 p-5 text-ash/70"
            >
              <p className="text-sm">GSTIN</p>
              <p className="font-mono text-lg font-bold tracking-wider text-gold-200">{contact.gstin}</p>
            </motion.div>
          </div>
        </div>

        {/* mobile: compact list */}
        <ul className="mt-6 grid max-w-md gap-2 text-center text-sm text-ash/80 lg:hidden">
          {pts.map((p, i) => (
            <li key={i}>
              <span className="font-bold text-gold-200">{t(p.title)}</span> · {t(p.body)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
