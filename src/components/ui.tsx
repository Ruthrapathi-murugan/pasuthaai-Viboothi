"use client";

import { motion, useScroll, useSpring, useMotionValueEvent, AnimatePresence } from "motion/react";
import { useState, type ReactNode } from "react";
import { useSite } from "./Providers";
import { contact, ui, whatsappLink, type T } from "@/lib/content";
import { WhatsAppIcon } from "./Icons";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its children into view once. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "p" | "span";
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </M>
  );
}

/** Small tilak mark used as a bullet / separator. */
export function TilakMark({ className = "h-3 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 12" className={className} aria-hidden="true">
      <path d="M2 3h20M3 6h18M2 9h20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 .8c1 1.8 1.8 3.4 1.5 5.4-.3 2.4-2.7 2.4-3 0-.3-2 .5-3.6 1.5-5.4z" fill="#f2590c" />
    </svg>
  );
}

export function SectionHeading({
  kicker,
  title,
  align = "center",
  light = false,
}: {
  kicker: T;
  title: T;
  align?: "center" | "left";
  light?: boolean;
}) {
  const { t } = useSite();
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-xl"}>
      <Reveal y={20}>
        <p
          className={`inline-flex items-center gap-3 text-sm font-semibold tracking-[0.2em] uppercase ${
            light ? "text-forest-800" : "text-gold-300"
          }`}
        >
          <TilakMark className="h-3 w-6 text-ash" />
          {t(kicker)}
          <TilakMark className="h-3 w-6 text-ash" />
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2
          className={`font-display mt-4 text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl ${
            light ? "text-forest-900" : "text-gold"
          }`}
        >
          {t(title)}
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <div className={`kolam-divider mt-6 w-48 ${center ? "mx-auto" : ""}`} />
      </Reveal>
    </div>
  );
}

/** Gold button / link. */
export function GoldButton({
  href,
  children,
  variant = "solid",
  className = "",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  className?: string;
  external?: boolean;
}) {
  const solid =
    "bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 text-forest-900 shadow-[0_10px_40px_-10px_rgba(245,197,66,0.7)]";
  const ghost = "border border-gold-400/60 text-gold-200 hover:bg-gold-400/10";
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 font-bold transition-colors ${
        variant === "solid" ? solid : ghost
      } ${className}`}
    >
      {variant === "solid" && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
      <span className="relative inline-flex items-center gap-2.5">{children}</span>
    </motion.a>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-gold-600 via-gold-300 to-kumkum"
      style={{ scaleX }}
    />
  );
}

export function FloatingWhatsApp() {
  const { t } = useSite();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setVisible(v > 500));

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={whatsappLink(t(ui.whatsappMsg))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t(ui.orderOnWhatsapp)}
          className="group fixed right-5 bottom-5 z-50 flex items-center"
          initial={{ opacity: 0, scale: 0.5, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 40 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <span className="mr-3 hidden rounded-full bg-forest-950/90 px-4 py-2 text-sm font-semibold text-ash opacity-0 shadow-lg transition-opacity group-hover:opacity-100 sm:block">
            {contact.phoneDisplay}
          </span>
          <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl">
            <span className="animate-pulse-ring absolute inset-0 rounded-full bg-[#25d366]" />
            <WhatsAppIcon className="relative h-7 w-7" />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
