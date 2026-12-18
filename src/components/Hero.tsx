"use client";

import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type Variants } from "motion/react";
import { useRef } from "react";
import { hero, ui, whatsappLink } from "@/lib/content";
import { useSite } from "./Providers";
import { AshParticles } from "./AshParticles";
import { Tripundra } from "./Tripundra";
import { GoldButton } from "./ui";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease } },
};

export function Hero() {
  const { t, ready } = useSite();
  const ref = useRef<HTMLElement>(null);

  // Scroll parallax
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const jarY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  // Mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const jarX = useTransform(sx, (v) => v * 18);
  const jarTiltY = useTransform(sx, (v) => v * 8);
  const jarTiltX = useTransform(sy, (v) => v * -6);
  const medX = useTransform(sx, (v) => v * -34);
  const medY = useTransform(sy, (v) => v * -26);

  const onMove = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const state = ready ? "show" : "hidden";

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={onMove}
      className="bg-texture relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
    >
      <AshParticles density={90} />

      {/* Rotating golden ornament ring in the background */}
      <motion.svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[150vmin] w-[150vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
        style={{ rotate: ringRotate }}
        aria-hidden="true"
      >
        <g fill="none" stroke="#f5c542" strokeWidth="0.6">
          {Array.from({ length: 24 }).map((_, i) => (
            <ellipse key={i} cx="200" cy="200" rx="190" ry="60" transform={`rotate(${i * 7.5} 200 200)`} />
          ))}
          <circle cx="200" cy="200" r="195" />
          <circle cx="200" cy="200" r="120" />
        </g>
      </motion.svg>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        {/* Copy */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          variants={container}
          initial="hidden"
          animate={state}
          className="relative z-10 text-center lg:text-left"
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-forest-950/40 px-4 py-1.5 text-sm font-semibold text-gold-200 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-kumkum" />
            {t(hero.eyebrow)}
          </motion.p>

          <motion.p variants={item} className="font-display mt-6 text-lg font-bold text-ash sm:text-xl lg:text-2xl">
            {t(hero.line1)} <span className="text-gold-300">{t(hero.line2)}</span>
          </motion.p>

          <motion.h1
            variants={{
              hidden: { opacity: 0, scale: 0.85, filter: "blur(14px)" },
              show: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 1.3, ease } },
            }}
            className="relative mx-auto mt-2 w-full max-w-[640px] lg:mx-0 lg:-ml-8"
          >
            <span className="sr-only">{t(ui.brand)}</span>
            <span className="relative block overflow-hidden">
              <Image
                src="/images/logo-emblem.webp"
                alt=""
                width={1400}
                height={818}
                preload
                fetchPriority="high"
                sizes="(max-width: 1024px) 92vw, 640px"
                className="mask-soft h-auto w-full"
              />
              {/* light sweep across the gold */}
              <motion.span
                className="pointer-events-none absolute inset-0 mix-blend-overlay"
                style={{
                  background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.75) 50%, transparent 65%)",
                  backgroundSize: "250% 100%",
                }}
                initial={{ backgroundPositionX: "150%" }}
                animate={ready ? { backgroundPositionX: ["150%", "-50%"] } : {}}
                transition={{ duration: 2.4, delay: 1, repeat: Infinity, repeatDelay: 3.5, ease: "easeInOut" }}
              />
            </span>
          </motion.h1>

          <motion.p variants={item} className="font-display -mt-2 text-xl font-bold text-ash sm:text-2xl">
            {t(hero.line3)}
          </motion.p>

          <motion.div variants={item} className="mt-5 flex justify-center lg:justify-start">
            <span className="rounded-full bg-gradient-to-r from-leaf/90 to-[#b5e07a] px-5 py-2 text-base font-extrabold text-forest-900 shadow-lg ring-2 ring-forest-950/40 sm:text-lg">
              {t(hero.tagline)}
            </span>
          </motion.div>

          <motion.p variants={item} className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ash/80 lg:mx-0">
            {t(hero.body)}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <GoldButton href={whatsappLink(t(ui.whatsappMsg))} external>
              <WhatsAppIcon className="h-5 w-5" />
              {t(ui.orderOnWhatsapp)}
            </GoldButton>
            <GoldButton href="#products" variant="ghost">
              {t(ui.explore)}
              <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </GoldButton>
          </motion.div>

          <motion.ul variants={item} className="mt-10 flex justify-center gap-8 lg:justify-start">
            {hero.badges.map((b) => (
              <li key={b.value} className="text-center">
                <p className="font-display text-gold text-2xl font-black sm:text-3xl">{b.value}</p>
                <p className="mt-1 text-xs font-semibold tracking-wider text-ash/70 uppercase">{t(b.label)}</p>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Visual */}
        <motion.div
          className="relative mx-auto flex h-[520px] w-full max-w-[460px] items-center justify-center sm:h-[600px]"
          style={{ y: jarY }}
          initial={{ opacity: 0, y: 80 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.4, ease }}
        >
          {/* glow */}
          <div className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle,rgba(245,197,66,0.35),transparent_65%)] blur-2xl" />

          {/* spinning lid medallion behind the jar */}
          <motion.div className="absolute -top-2 -right-4 h-56 w-56 sm:h-64 sm:w-64" style={{ x: medX, y: medY }}>
            <div className="animate-spin-slow relative h-full w-full rounded-full shadow-[0_0_60px_rgba(245,197,66,0.35)] ring-4 ring-gold-500/60">
              <Image src="/images/lid-medallion.webp" alt="" fill sizes="256px" className="rounded-full object-cover" />
            </div>
          </motion.div>

          {/* the jar inside a temple arch */}
          <motion.div
            className="relative"
            style={{ x: jarX, rotateY: jarTiltY, rotateX: jarTiltX, transformPerspective: 900 }}
          >
            <div className="animate-float">
              <div className="arch relative h-[440px] w-[250px] overflow-hidden border-[3px] border-gold-400 bg-ash shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7),0_0_0_10px_rgba(212,160,23,0.15)] sm:h-[500px] sm:w-[285px]">
                <Image
                  src="/images/jar-tall-front.webp"
                  alt={t({ ta: "பசுத்தாய் விபூதி ஜாடி", en: "Pasuthaai Viboothi jar" })}
                  fill
                  preload
                  sizes="290px"
                  className="object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/25" />
              </div>
            </div>
          </motion.div>

          {/* 100% natural seal */}
          <motion.div
            className="absolute bottom-6 -left-2 grid h-28 w-28 place-items-center rounded-full bg-forest-950/80 text-center shadow-2xl ring-2 ring-gold-400 backdrop-blur sm:left-0"
            initial={{ scale: 0, rotate: -90 }}
            animate={ready ? { scale: 1, rotate: -8 } : {}}
            transition={{ delay: 1.4, type: "spring", stiffness: 200, damping: 14 }}
          >
            <div>
              <p className="font-display text-gold text-2xl leading-none font-black">100%</p>
              <p className="mt-1 text-sm font-bold text-gold-200">{t({ ta: "இயற்கை", en: "Natural" })}</p>
            </div>
          </motion.div>

          {/* tilak */}
          <div className="absolute right-0 bottom-16 w-28 rotate-[-6deg] sm:w-32">
            <Tripundra play={ready} delay={1.2} duration={0.5} />
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#story"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-semibold tracking-[0.3em] text-gold-200/80 uppercase md:flex"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 2 }}
      >
        {t(ui.scroll)}
        <span className="relative h-10 w-6 rounded-full border border-gold-300/60">
          <motion.span
            className="absolute top-2 left-1/2 h-2 w-1 -translate-x-1/2 rounded-full bg-gold-300"
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </span>
      </motion.a>
    </section>
  );
}
