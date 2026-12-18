"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { Tripundra } from "./Tripundra";
import { useSite } from "./Providers";

export function Preloader() {
  const { setReady, t } = useSite();
  const [show, setShow] = useState(true);
  const lenis = useLenis();

  useEffect(() => {
    const seen = sessionStorage.getItem("intro-seen") === "1";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ms = seen || reduce ? 350 : 2600;
    const timer = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("intro-seen", "1");
    }, ms);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (show) lenis?.stop();
    else lenis?.start();
  }, [show, lenis]);

  return (
    <AnimatePresence onExitComplete={() => setReady(true)}>
      {show && (
        <motion.div
          key="preloader"
          className="bg-texture fixed inset-0 z-[100] flex flex-col items-center justify-center"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
          onClick={() => setShow(false)}
        >
          <Tripundra className="w-44 sm:w-56" duration={0.55} />
          <motion.p
            className="font-display text-gold mt-6 text-3xl sm:text-4xl font-bold"
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 1.3, duration: 0.8 }}
          >
            {t({ ta: "பசுத்தாய் விபூதி", en: "Pasuthaai Viboothi" })}
          </motion.p>
          <motion.div
            className="mt-6 h-px w-40 origin-left bg-gradient-to-r from-transparent via-gold-400 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
