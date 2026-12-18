"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useState } from "react";
import { contact, products, ui, whatsappLink } from "@/lib/content";
import { useSite } from "./Providers";
import { GoldButton, Reveal, SectionHeading } from "./ui";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

type Product = (typeof products.items)[number];

function ProductCard({ p, index }: { p: Product; index: number }) {
  const { t, lang } = useSite();
  const [flipped, setFlipped] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 15 });
  const shineX = useTransform(mx, [-0.5, 0.5], ["0%", "100%"]);
  const shine = useTransform(shineX, (x) => `radial-gradient(circle at ${x} 30%, rgba(255,255,255,0.7), transparent 50%)`);

  const name = t(p.name);
  const msg =
    lang === "ta"
      ? `வணக்கம்! பசுத்தாய் விபூதி – ${name} ஆர்டர் செய்ய விரும்புகிறேன்.`
      : `Hello! I would like to order Pasuthaai Viboothi – ${name}.`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="border-gold-gradient relative flex flex-col items-center rounded-[2rem] p-8 text-center [--card-bg:#062a06] sm:p-10"
    >
      <div
        className="relative w-full"
        style={{ perspective: 1000 }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setFlipped(true)}
        onPointerLeave={(e) => {
          mx.set(0);
          my.set(0);
          if (e.pointerType === "mouse") setFlipped(false);
        }}
        onPointerUp={(e) => e.pointerType !== "mouse" && setFlipped((f) => !f)}
      >
        <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative mx-auto h-[380px] w-[230px] sm:h-[440px] sm:w-[260px]">
          <div className="absolute inset-x-6 -bottom-4 h-10 rounded-[50%] bg-black/50 blur-xl" style={{ transform: "translateZ(-40px)" }} />
          <motion.div
            className="relative h-full w-full"
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
            style={{ transformStyle: "preserve-3d" }}
          >
            {[p.front, p.back].map((src, i) => (
              <div
                key={src}
                className="arch absolute inset-0 overflow-hidden border-[3px] border-gold-400 bg-ash"
                style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: i ? "rotateY(180deg)" : undefined }}
              >
                <Image src={src} alt={`${name} – ${i ? "back" : "front"}`} fill sizes="260px" className="object-cover" />
                <motion.div
                  className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                  style={{
                    background: shine,
                  }}
                />
              </div>
            ))}
          </motion.div>
        </motion.div>
        <p className="mt-6 text-xs font-semibold tracking-[0.25em] text-gold-300/70 uppercase">
          {t({ ta: "திருப்பிப் பார்க்க தொடவும்", en: "Hover or tap to turn" })}
        </p>
      </div>

      <h3 className="font-display text-gold mt-6 text-3xl font-bold">{name}</h3>
      <p className="mt-2 text-lg text-ash/75">{t(p.desc)}</p>
      {(p.size || p.price) && (
        <p className="mt-3 flex items-center gap-3 text-lg font-bold text-gold-200">
          {p.size && <span className="rounded-full border border-gold-400/40 px-3 py-1 text-sm">{p.size}</span>}
          {p.price && <span>{p.price}</span>}
        </p>
      )}
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <GoldButton href={whatsappLink(msg)} external>
          <WhatsAppIcon className="h-5 w-5" /> {t(ui.orderNow)}
        </GoldButton>
        <GoldButton href={`tel:+${contact.phoneIntl}`} variant="ghost">
          <PhoneIcon className="h-5 w-5" /> {t(ui.callUs)}
        </GoldButton>
      </div>
    </motion.article>
  );
}

export function Products() {
  const { t } = useSite();
  return (
    <section id="products" className="bg-texture-dark relative overflow-hidden py-28 lg:py-36">
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-gold-400/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading kicker={products.kicker} title={products.title} />
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {products.items.map((p, i) => (
            <ProductCard key={p.id} p={p} index={i} />
          ))}
        </div>
        <Reveal className="mt-10 text-center text-ash/70">{t(products.note)}</Reveal>
      </div>
    </section>
  );
}
