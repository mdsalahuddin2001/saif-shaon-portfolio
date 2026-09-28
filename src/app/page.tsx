import { Nav } from "@/components/nav";
import { About } from "@/components/sections/about";
import { Curriculum } from "@/components/sections/curriculum";
import { Faq } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Mentor } from "@/components/sections/mentor";
import { Pricing } from "@/components/sections/pricing";
import { Testimonials } from "@/components/sections/testimonials";
import { Why } from "@/components/sections/why";
import { Works } from "@/components/sections/works";
import { Sprite } from "@/components/primitives";

// 1:1 clone of cliplabstudio.framer.ai (placeholder content — see src/content/home.ts).
export default function Home() {
  return (
    <>
      <Sprite />
      <Nav />
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <Why />
        <Curriculum />
        <Works />
        <Pricing />
        <Mentor />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
