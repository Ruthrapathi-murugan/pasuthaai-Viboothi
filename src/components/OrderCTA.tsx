"use client";

import { motion } from "motion/react";
import { contact, order, ui, whatsappLink } from "@/lib/content";
import { useSite } from "./Providers";
import { WhatsAppIcon } from "./Icons";

/** The yellow call-to-action band from the poster, with the number rolling in digit by digit. */
export function OrderCTA() {
  const { t } = useSite();
  const chars = contact.phoneDisplay.split("");

  return (
    <section className="relative overflow-hidden bg-sun py-16 text-forest-900 sm:py-20">
      {/* moving shine */}
      <motion.div
        className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent"
        animate={{ x: ["-120%", "420%"] }}
        transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
      />
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full border-[30px] border-forest-800/5" />
      <div className="pointer-events-none absolute -right-20 -bottom-28 h-80 w-80 rounded-full border-[40px] border-forest-800/5" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-10 px-5 text-center lg:flex-row lg:px-8 lg:text-left">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-display text-2xl font-bold text-forest-800 sm:text-3xl">{t(order.line1)}</p>
          <p className="font-display mt-2 text-2xl font-bold text-forest-800 sm:text-3xl">{t(order.line2)}</p>
        </motion.div>

        <a
          href={whatsappLink(t(ui.whatsappMsg))}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4"
          aria-label={`${t(ui.orderOnWhatsapp)} ${contact.phoneDisplay}`}
        >
          <motion.span
            className="relative grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#25d366] text-white shadow-xl"
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
          >
            <span className="animate-pulse-ring absolute inset-0 rounded-full bg-[#25d366]" />
            <WhatsAppIcon className="relative h-9 w-9" />
          </motion.span>
          <motion.span
            className="flex overflow-hidden font-sans text-4xl font-black tracking-tight text-[#d7141a] sm:text-6xl"
            aria-hidden="true"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {chars.map((c, i) => (
              <motion.span
                key={i}
                className={c === " " ? "w-3 sm:w-5" : "inline-block"}
                variants={{
                  hidden: { y: "110%" },
                  show: { y: "0%", transition: { delay: 0.2 + i * 0.05, type: "spring", stiffness: 260, damping: 20 } },
                }}
              >
                {c === " " ? "" : c}
              </motion.span>
            ))}
          </motion.span>
        </a>
      </div>
    </section>
  );
}
