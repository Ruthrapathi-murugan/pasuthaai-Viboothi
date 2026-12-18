"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { story } from "@/lib/content";
import { useSite } from "./Providers";
import { Reveal, SectionHeading } from "./ui";

/** Words light up one by one as the paragraph scrolls through the viewport. */
function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="flex flex-wrap text-xl leading-relaxed font-semibold sm:text-2xl">
      {words.map((w, i) => (
        <Word key={`${w}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const color = useTransform(progress, range, ["#f3efe8", "#ffe08a"]);
  return (
    <motion.span style={{ opacity, color }} className="mr-[0.3em]">
      {children}
    </motion.span>
  );
}

export function Story() {
  const { t } = useSite();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-30, 40]);
  const cowY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 160]);

  const ringText = "பசுத்தாய் விபூதி • PASUTHAAI VIBOOTHI • 100% இயற்கை • ";

  return (
    <section id="story" ref={ref} className="bg-texture-dark relative overflow-hidden py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
        {/* Visual */}
        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          {/* circular text ring */}
          <motion.svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full" style={{ rotate: ringRotate }} aria-hidden="true">
            <defs>
              <path id="ring" d="M250,250 m-228,0 a228,228 0 1,1 456,0 a228,228 0 1,1 -456,0" />
            </defs>
            <circle cx="250" cy="250" r="246" fill="none" stroke="#d4a017" strokeOpacity=".35" />
            <circle cx="250" cy="250" r="210" fill="none" stroke="#d4a017" strokeOpacity=".35" strokeDasharray="2 6" />
            <text fill="#f5c542" fontSize="19" fontWeight="700" letterSpacing="3">
              <textPath href="#ring">{ringText.repeat(2)}</textPath>
            </text>
          </motion.svg>

          <motion.div className="absolute inset-[12%] rounded-full shadow-[0_0_80px_rgba(245,197,66,0.3)]" style={{ rotate }}>
            <Image
              src="/images/lid-medallion.webp"
              alt={t({ ta: "பசு மற்றும் கன்றுடன் ஜாடி மூடி", en: "Jar lid showing a cow with her calf" })}
              fill
              sizes="(max-width: 1024px) 80vw, 420px"
              className="rounded-full object-cover ring-4 ring-gold-500/70"
            />
          </motion.div>

          <motion.div
            className="absolute -right-4 -bottom-10 w-44 sm:w-56"
            style={{ y: cowY }}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring" }}
          >
            <Image src="/images/cow-calf.webp" alt="" width={900} height={844} sizes="224px" className="mask-soft h-auto w-full" />
          </motion.div>
        </div>

        {/* Copy */}
        <div>
          <SectionHeading kicker={story.kicker} title={story.title} align="left" />
          <Reveal delay={0.1} className="mt-8 text-lg leading-relaxed text-ash/80">
            {t(story.p1)}
          </Reveal>
          <div className="mt-8">
            <ScrollWords key={t(story.p2)} text={t(story.p2)} />
          </div>
          <Reveal delay={0.1} className="mt-10">
            <blockquote className="relative border-l-4 border-kumkum pl-6">
              <span className="font-display absolute -top-8 -left-2 text-7xl text-gold-500/30">“</span>
              <p className="font-display text-gold text-2xl font-bold sm:text-3xl">{t(story.quote)}</p>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
