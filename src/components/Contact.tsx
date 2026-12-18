"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { contact, contactSection, footer, nav, ui, whatsappLink } from "@/lib/content";
import { useSite } from "./Providers";
import { ArrowUpIcon, FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon, XIcon } from "./Icons";
import { Reveal, SectionHeading } from "./ui";

const socials = [
  { href: contact.socials.instagram, Icon: InstagramIcon, label: "Instagram" },
  { href: contact.socials.facebook, Icon: FacebookIcon, label: "Facebook" },
  { href: contact.socials.twitter, Icon: XIcon, label: "X (Twitter)" },
];

export function Contact() {
  const { t } = useSite();

  const cards = [
    {
      Icon: PhoneIcon,
      label: t(contactSection.phone),
      value: contact.phoneDisplay,
      href: `tel:+${contact.phoneIntl}`,
      extra: { href: whatsappLink(t(ui.whatsappMsg)), text: "WhatsApp" },
    },
    { Icon: MailIcon, label: t(contactSection.email), value: contact.email, href: `mailto:${contact.email}` },
    {
      Icon: PinIcon,
      label: t(contactSection.address),
      value: t(contact.address),
      href: contact.mapLink,
      extra: { href: contact.mapLink, text: t(contactSection.directions) },
    },
  ];

  return (
    <section id="contact" className="bg-texture-dark relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading kicker={contactSection.kicker} title={contactSection.title} />

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col gap-5">
            {cards.map(({ Icon, label, value, href, extra }, i) => (
              <Reveal key={label} delay={i * 0.1}>
                <div className="group border-gold-gradient flex gap-5 rounded-2xl p-6 transition-transform duration-500 [--card-bg:#062a06] hover:-translate-y-1">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-600 text-forest-900 transition-transform duration-500 group-hover:rotate-[10deg]">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold tracking-wider text-gold-300/80 uppercase">{label}</p>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="mt-1 block text-lg font-bold break-words text-ash transition-colors hover:text-gold-200"
                    >
                      {value}
                    </a>
                    {extra && (
                      <a
                        href={extra.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-leaf hover:underline"
                      >
                        {extra.text === "WhatsApp" && <WhatsAppIcon className="h-4 w-4" />}
                        {extra.text} →
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.3} className="flex flex-wrap items-center gap-4 pt-2">
              <span className="font-semibold text-ash/70">{t(contactSection.follow)}</span>
              <div className="flex gap-3">
                {socials.map(({ href, Icon, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ y: -4, rotate: -6 }}
                    className="grid h-12 w-12 place-items-center rounded-full border border-gold-400/50 text-gold-200 transition-colors hover:bg-gold-400 hover:text-forest-900"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
              <span className="font-semibold text-gold-200">@{contact.handle}</span>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="border-gold-gradient h-full min-h-[380px] overflow-hidden rounded-3xl p-1.5 [--card-bg:#062a06]">
              <iframe
                title={t(contactSection.address)}
                src={contact.mapEmbed}
                className="h-full min-h-[370px] w-full rounded-[1.25rem] [filter:saturate(0.85)_contrast(1.05)]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useSite();
  const lenis = useLenis();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-gold-400/20 bg-forest-950 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-[auto_1fr_auto]">
          <Image src="/images/logo-emblem.webp" alt={t(ui.brand)} width={1400} height={818} sizes="240px" className="mask-soft h-auto w-60" />
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="font-semibold text-ash/70 transition-colors hover:text-gold-200">
                {t(n.label)}
              </a>
            ))}
          </nav>
          <button
            onClick={() => lenis?.scrollTo(0, { duration: 2 })}
            className="group mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold-400/50 text-gold-200 transition-colors hover:bg-gold-400 hover:text-forest-900"
            aria-label="Back to top"
          >
            <ArrowUpIcon className="h-6 w-6 transition-transform group-hover:-translate-y-1" />
          </button>
        </div>
        <div className="kolam-divider my-10 w-full opacity-50" />
        <div className="flex flex-col items-center justify-between gap-3 text-center text-sm text-ash/60 md:flex-row md:text-left">
          <p>
            © {year} {t(ui.brand)} · {contact.business}. {t(footer.rights)}
          </p>
          <p>GSTIN: {contact.gstin}</p>
          <p className="text-gold-300/80">{t(footer.made)} 🙏</p>
        </div>
      </div>
    </footer>
  );
}
