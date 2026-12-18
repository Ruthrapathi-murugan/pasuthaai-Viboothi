"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { nav, ui, whatsappLink } from "@/lib/content";
import { useSite } from "./Providers";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./Icons";

function LangToggle() {
  const { lang, setLang } = useSite();
  return (
    <div className="relative flex rounded-full border border-gold-400/40 bg-forest-950/40 p-1 text-xs font-bold">
      {(["ta", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`relative z-10 rounded-full px-2.5 py-1.5 transition-colors sm:px-3 ${
            lang === l ? "text-forest-900" : "text-gold-200 hover:text-gold-50"
          }`}
          aria-pressed={lang === l}
        >
          {lang === l && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-gold-200 to-gold-500"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          {l === "ta" ? "தமிழ்" : "EN"}
        </button>
      ))}
    </div>
  );
}

export function Navbar() {
  const { t, ready } = useSite();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 40);
    setHidden(v > prev && v > 400 && !open);
  });

  // Highlight the section currently on screen
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  const go = (id: string) => {
    setOpen(false);
    lenis?.scrollTo(`#${id}`, { offset: id === "home" ? 0 : -70, duration: 1.4 });
  };

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,backdrop-filter] duration-500 ${
          scrolled ? "bg-forest-950/75 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl" : ""
        }`}
        initial={{ y: -100 }}
        animate={{ y: ready ? (hidden ? -100 : 0) : -100 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-5 lg:px-8">
          <button onClick={() => go("home")} className="flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label={t(ui.brand)}>
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-gold-400/70 sm:h-11 sm:w-11">
              <Image src="/images/lid-medallion.webp" alt="" fill sizes="44px" className="object-cover" />
            </span>
            <span className="font-display text-gold truncate py-1 text-base leading-none font-bold sm:text-xl">{t(ui.brand)}</span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className={`relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active === n.id ? "text-gold-200" : "text-ash/80 hover:text-gold-200"
                }`}
              >
                {active === n.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-gold-500 via-gold-200 to-gold-500"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {t(n.label)}
              </button>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <LangToggle />
            <a
              href={whatsappLink(t(ui.whatsappMsg))}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 px-5 py-2.5 text-sm font-bold text-forest-900 transition-transform hover:scale-105 md:inline-flex"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              {t(ui.orderNow)}
            </a>
            <button
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full border border-gold-400/40 text-gold-200 lg:hidden"
              aria-label="Open menu"
            >
              <MenuIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="bg-texture fixed inset-0 z-[70] flex flex-col px-6 pt-6 pb-10 lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 5%)" }}
            animate={{ clipPath: "circle(150% at 92% 5%)" }}
            exit={{ clipPath: "circle(0% at 92% 5%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-gold text-xl font-bold">{t(ui.brand)}</span>
              <button
                onClick={() => setOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full border border-gold-400/40 text-gold-200"
                aria-label="Close menu"
              >
                <CloseIcon className="h-6 w-6" />
              </button>
            </div>
            <nav className="mt-12 flex flex-col gap-2">
              {nav.map((n, i) => (
                <motion.button
                  key={n.id}
                  onClick={() => go(n.id)}
                  className="font-display flex items-baseline gap-4 border-b border-gold-400/15 py-4 text-left text-3xl font-bold text-ash"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.06 }}
                >
                  <span className="text-sm text-gold-400">0{i + 1}</span>
                  {t(n.label)}
                </motion.button>
              ))}
            </nav>
            <motion.a
              href={whatsappLink(t(ui.whatsappMsg))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#25d366] py-4 font-bold text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <WhatsAppIcon className="h-5 w-5" /> {t(ui.orderOnWhatsapp)}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
