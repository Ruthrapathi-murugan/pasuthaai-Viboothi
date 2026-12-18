"use client";

import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { process as steps } from "@/lib/content";
import { useSite } from "./Providers";
import { CowIcon, FlameIcon, JarIcon, SieveIcon, SunIcon } from "./Icons";
import { SectionHeading } from "./ui";

const icons = [CowIcon, SunIcon, FlameIcon, SieveIcon, JarIcon];

function Step({
  i,
  total,
  progress,
  title,
  body,
}: {
  i: number;
  total: number;
  progress: MotionValue<number>;
  title: string;
  body: string;
}) {
  const Icon = icons[i];
  const at = (i + 0.5) / total;
  const lit = useTransform(progress, [at - 0.08, at], [0, 1]);
  const bg = useTransform(lit, [0, 1], ["rgba(6,42,6,1)", "rgba(245,197,66,1)"]);
  const color = useTransform(lit, [0, 1], ["#f5c542", "#062a06"]);
  const shadow = useTransform(lit, [0, 1], ["0 0 0 rgba(245,197,66,0)", "0 0 40px rgba(245,197,66,0.6)"]);
  const left = i % 2 === 0;

  return (
    <li className="relative grid grid-cols-[56px_1fr] items-center gap-6 md:grid-cols-[1fr_72px_1fr] md:gap-10">
      <motion.div
        className={`order-2 md:order-none ${left ? "md:text-right" : "md:col-start-3 md:row-start-1"}`}
        initial={{ opacity: 0, x: left ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-sm font-bold tracking-[0.25em] text-kumkum uppercase">
          {String(i + 1).padStart(2, "0")}
        </p>
        <h3 className="font-display mt-1 text-2xl font-bold text-gold-200 sm:text-3xl">{title}</h3>
        <p className="mt-2 text-lg text-ash/75">{body}</p>
      </motion.div>
      <motion.div
        className="relative z-10 order-1 grid h-14 w-14 place-items-center rounded-full border-2 border-gold-400 md:order-none md:col-start-2 md:row-start-1 md:h-[72px] md:w-[72px]"
        style={{ backgroundColor: bg, color, boxShadow: shadow }}
      >
        <Icon className="h-7 w-7 md:h-8 md:w-8" />
      </motion.div>
    </li>
  );
}

export function Process() {
  const { t } = useSite();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="process" className="bg-texture relative overflow-hidden py-28 lg:py-36">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <SectionHeading kicker={steps.kicker} title={steps.title} />

        <div ref={ref} className="relative mt-20">
          {/* the track and its glowing fill */}
          <div className="absolute top-0 bottom-0 left-[27px] w-[2px] bg-gold-400/15 md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            className="absolute top-0 bottom-0 left-[27px] w-[2px] origin-top bg-gradient-to-b from-gold-200 via-gold-400 to-kumkum md:left-1/2 md:-translate-x-1/2"
            style={{ scaleY: progress }}
          />
          <ol className="relative flex flex-col gap-16">
          {steps.steps.map((s, i) => (
            <Step key={i} i={i} total={steps.steps.length} progress={progress} title={t(s.title)} body={t(s.body)} />
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
