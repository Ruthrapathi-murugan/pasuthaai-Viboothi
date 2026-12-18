import type { Metadata, Viewport } from "next";
import { Catamaran, Cinzel, Noto_Serif_Tamil } from "next/font/google";
import { Providers } from "@/components/Providers";
import { contact } from "@/lib/content";
import "./globals.css";

const notoSerifTamil = Noto_Serif_Tamil({
  subsets: ["tamil", "latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-noto-serif-tamil",
  display: "swap",
});
const cinzel = Cinzel({ subsets: ["latin"], weight: ["600", "700", "900"], variable: "--font-cinzel", display: "swap" });
const catamaran = Catamaran({ subsets: ["tamil", "latin"], variable: "--font-catamaran", display: "swap" });

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to your live domain (e.g. https://pasuthaaiviboothi.com) when you deploy.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "பசுத்தாய் விபூதி | Pasuthaai Viboothi – Pure Native Cow Dung Holy Ash, Palani",
  description:
    "Pasuthaai Viboothi: 100% natural holy ash (thiruneeru) made the traditional way from native cow dung in Palani, Tamil Nadu. Order on WhatsApp at 90433 95411.",
  keywords: [
    "viboothi",
    "vibhuti",
    "thiruneeru",
    "திருநீறு",
    "விபூதி",
    "pasuthaai viboothi",
    "native cow dung viboothi",
    "Palani viboothi",
    "holy ash",
  ],
  openGraph: {
    title: "பசுத்தாய் விபூதி | Pasuthaai Viboothi",
    description: "Pure holy ash made from native cow dung. From Palani, with devotion.",
    type: "website",
    locale: "ta_IN",
    alternateLocale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#062a06",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Pasuthaai Viboothi",
  alternateName: "பசுத்தாய் விபூதி",
  description: "100% natural holy ash made from native cow dung.",
  telephone: `+${contact.phoneIntl}`,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Devar Nagar, Manoor",
    addressLocality: "Palani",
    addressRegion: "Tamil Nadu",
    postalCode: "624618",
    addressCountry: "IN",
  },
  sameAs: Object.values(contact.socials),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ta" className={`${notoSerifTamil.variable} ${cinzel.variable} ${catamaran.variable}`} suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
