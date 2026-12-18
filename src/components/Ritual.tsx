"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ritual } from "@/lib/content";
import { useSite } from "./Providers";
import { Tripundra } from "./Tripundra";
import { DotIcon, HandIcon, LinesIcon, OmIcon } from "./Icons";
import { SectionHeading } from "./ui";

const stepIcons = [HandIcon, OmIcon, LinesIcon, DotIcon];

function StepItem({ i, active, onActive, title, body }: { i: number; active: boolean; onActive: (i: number) => void; title: string; body: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-50% 0px -50% 0px" });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);
  const Icon = stepIcons[i];

  return (
    <li ref={ref} className="flex min-h-[38vh] items-center lg:min-h-[60vh]">
      <motion.div
        animate={{ opacity: active ? 1 : 0.35, x: active ? 0 : 12 }}
        transition={{ duration: 0.5 }}
        className="flex gap-5"
      >
        <div
          className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 transition-colors duration-500 ${
            active ? "border-gold-300 bg-gold-400 text-forest-900" : "border-gold-400/40 text-gold-300"
          }`}
        >
          <Icon className="h-7 w-7" />
        </div>
        <div>
          <p className="text-sm font-bold tracking-[0.25em] text-kumkum uppercase">0{i + 1}</p>
          <h3 className="font-display mt-1 text-3xl font-bold text-gold-200 sm:text-4xl">{title}</h3>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-ash/80">{body}</p>
        </div>
      </motion.div>
    </li>
  );
}

/** A warm sandal-toned disc on which each step is illustrated. */
function Visual({ step }: { step: number }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]">
      <motion.div
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_40%_35%,#f1d6b0,#d9a978_55%,#a8714a)] shadow-[inset_0_-20px_60px_rgba(80,40,10,0.45),0_30px_80px_-20px_rgba(0,0,0,0.7)]"
        animate={{ scale: [1, 1.015, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute -inset-4 rounded-full border border-dashed border-gold-400/40" />
      <motion.div
        className="absolute -inset-10 rounded-full border border-gold-400/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="absolute inset-0" style={{ transform: `rotate(${i * 30}deg)` }}>
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-gold-400/60" />
          </span>
        ))}
      </motion.div>

      <div className="absolute inset-0 grid place-items-center">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="pinch" className="relative h-40 w-40 scale-50 sm:scale-75 lg:scale-100" exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.25 } }}>
              {Array.from({ length: 40 }).map((_, i) => {
                const a = (i / 40) * Math.PI * 2;
                const r = 20 + (i % 5) * 10;
                return (
                  <motion.span
                    key={i}
                    className="absolute top-1/2 left-1/2 rounded-full bg-ash"
                    style={{ width: 4 + (i % 3) * 2, height: 4 + (i % 3) * 2 }}
                    initial={{ x: Math.cos(a) * r * 2.5, y: Math.sin(a) * r * 2.5, opacity: 0 }}
                    animate={{ x: Math.cos(a) * r, y: Math.sin(a) * r * 0.4 + 10, opacity: 0.9 }}
                    transition={{ duration: 1.2, delay: i * 0.015, ease: [0.22, 1, 0.36, 1] }}
                  />
                );
              })}
            </motion.div>
          )}
          {step === 1 && (
            <motion.p
              key="om"
              className="font-display text-[4.5rem] leading-none sm:text-[6rem] lg:text-[9rem] font-black text-forest-800/80 drop-shadow-[0_0_30px_rgba(255,224,138,0.9)]"
              initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.3, transition: { duration: 0.25 } }}
              transition={{ type: "spring", stiffness: 120, damping: 12 }}
            >
              ௐ
            </motion.p>
          )}
          {step >= 2 && (
            <motion.div key="lines" className="w-[78%]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Tripundra play showDot={step === 3} duration={0.6} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Ritual() {
  const { t } = useSite();
  const [step, setStep] = useState(0);

  return (
    <section id="ritual" className="bg-texture-dark relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading kicker={ritual.kicker} title={ritual.title} />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="sticky top-[64px] z-10 h-fit self-start bg-gradient-to-b from-forest-900 via-forest-900/95 to-transparent pt-4 pb-8 lg:top-[calc(50vh-240px)] lg:bg-none lg:py-6">
            <div className="mx-auto max-w-[170px] sm:max-w-[240px] lg:max-w-none">
              <Visual step={step} />
            </div>
            <div className="mt-6 flex justify-center gap-2 lg:mt-12">
              {ritual.steps.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === step ? "w-10 bg-gold-400" : "w-4 bg-gold-400/30"}`}
                />
              ))}
            </div>
          </div>
          <ol className="relative">
            {ritual.steps.map((s, i) => (
              <StepItem key={i} i={i} active={i === step} onActive={setStep} title={t(s.title)} body={t(s.body)} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
