import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Story } from "@/components/Story";
import { JarShowcase } from "@/components/JarShowcase";
import { Features } from "@/components/Features";
import { Products } from "@/components/Products";
import { Process } from "@/components/Process";
import { Ritual } from "@/components/Ritual";
import { Gallery } from "@/components/Gallery";
import { OrderCTA } from "@/components/OrderCTA";
import { Contact, Footer } from "@/components/Contact";
import { FloatingWhatsApp, ScrollProgress } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <JarShowcase />
        <Features />
        <Products />
        <Process />
        <Ritual />
        <Gallery />
        <OrderCTA />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
