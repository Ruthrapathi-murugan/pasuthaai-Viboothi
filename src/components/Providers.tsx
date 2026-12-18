"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import type { Lang, T } from "@/lib/content";

type SiteContext = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (x: T) => string;
  /** true once the intro animation has finished */
  ready: boolean;
  setReady: (r: boolean) => void;
};

const Ctx = createContext<SiteContext | null>(null);

export function useSite() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useSite must be used inside <Providers>");
  return c;
}

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ta");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "ta" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  }, []);

  const t = useCallback((x: T) => x[lang], [lang]);

  return (
    <Ctx.Provider value={{ lang, setLang, t, ready, setReady }}>
      <MotionConfig reducedMotion="user">
        <ReactLenis root options={{ lerp: 0.09, anchors: { offset: -70 } }}>
          {children}
        </ReactLenis>
      </MotionConfig>
    </Ctx.Provider>
  );
}
