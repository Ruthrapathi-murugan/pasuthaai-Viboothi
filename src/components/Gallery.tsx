"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { gallery } from "@/lib/content";
import { useSite } from "./Providers";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./Icons";
import { SectionHeading } from "./ui";

export function Gallery() {
  const { t } = useSite();
  const [open, setOpen] = useState<number | null>(null);
  const lenis = useLenis();
  const imgs = gallery.images;

  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + imgs.length) % imgs.length)),
    [imgs.length]
  );

  useEffect(() => {
    if (open === null) {
      lenis?.start();
      return;
    }
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis, step]);

  return (
    <section className="bg-texture relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading kicker={gallery.kicker} title={gallery.title} />

        <div className="mt-16 columns-2 gap-4 sm:gap-6 lg:columns-3">
          {imgs.map((img, i) => (
            <motion.button
              key={img.src}
              onClick={() => setOpen(i)}
              className="group relative mb-4 block w-full overflow-hidden rounded-2xl border border-gold-400/30 bg-ash sm:mb-6"
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              aria-label={t(img.alt)}
            >
              <motion.div layoutId={`gal-${i}`}>
                <Image
                  src={img.src}
                  alt={t(img.alt)}
                  width={img.w}
                  height={img.h}
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full transition-transform duration-700 group-hover:scale-110"
                />
              </motion.div>
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-forest-950/90 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="text-left font-semibold text-gold-200">{t(img.alt)}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-forest-950/95 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              layoutId={`gal-${open}`}
              className="relative max-h-[86vh] overflow-hidden rounded-2xl border-2 border-gold-400 bg-ash"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={imgs[open].src}
                alt={t(imgs[open].alt)}
                width={imgs[open].w}
                height={imgs[open].h}
                sizes="90vw"
                className="h-auto max-h-[86vh] w-auto max-w-[92vw] object-contain"
              />
            </motion.div>
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center font-semibold text-gold-200">
              {t(imgs[open].alt)} · {open + 1}/{imgs.length}
            </p>
            {[
              { d: -1, Icon: ChevronLeftIcon, cls: "left-3 sm:left-8", label: "Previous" },
              { d: 1, Icon: ChevronRightIcon, cls: "right-3 sm:right-8", label: "Next" },
            ].map(({ d, Icon, cls, label }) => (
              <button
                key={d}
                aria-label={label}
                onClick={(e) => {
                  e.stopPropagation();
                  step(d);
                }}
                className={`absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-gold-400/50 bg-forest-900/80 text-gold-200 transition hover:bg-gold-400 hover:text-forest-900 ${cls}`}
              >
                <Icon className="h-6 w-6" />
              </button>
            ))}
            <button
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="absolute top-5 right-5 grid h-12 w-12 place-items-center rounded-full border border-gold-400/50 text-gold-200 transition hover:bg-gold-400 hover:text-forest-900"
            >
              <CloseIcon className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
