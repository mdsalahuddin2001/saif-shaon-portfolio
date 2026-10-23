import { Nav } from "@/components/nav";
import { Community } from "@/components/sections/community";
import { Faq } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Insights } from "@/components/sections/insights";
import { Pricing } from "@/components/sections/pricing";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { VideoTestimonials } from "@/components/sections/video-testimonials";
import { Work } from "@/components/sections/work";

// Layout mirrors cinevo-x.webflow.io (placeholder copy — see src/content/home.ts).
export default function Home() {
  return (
    <>
      <Nav />
      <main className="overflow-x-clip">
        <Hero />
        <Services />
        <Work />
        <Process />
        <VideoTestimonials />
        <Pricing />
        <Testimonials />
        <Community />
        <Faq />
        <Insights />
      </main>
      <Footer />
    </>
  );
}
