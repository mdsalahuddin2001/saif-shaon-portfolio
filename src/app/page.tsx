import { Nav } from "@/components/nav";
import { About } from "@/components/sections/about";
import { Community } from "@/components/sections/community";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Features } from "@/components/sections/features";
import { Footer } from "@/components/sections/footer";
import { Clients, Hero } from "@/components/sections/hero";
import { Insights } from "@/components/sections/insights";
import { Pricing } from "@/components/sections/pricing";
import { Services } from "@/components/sections/services";
import { VideoTestimonials } from "@/components/sections/video-testimonials";
import { Work } from "@/components/sections/work";
import { homeJsonLd, jsonLdHtml } from "@/lib/structured-data";

// Layout mirrors cinevo-x.webflow.io (placeholder copy — see src/content/home.ts).
export default function Home() {
  return (
    <>
      {/* Person + VideoObject structured data for every embedded video (see src/lib/structured-data.ts). */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(homeJsonLd()) }} />
      <Nav />
      <main className="overflow-x-clip">
        <Hero />
        <Clients />
        <Services />
        <Work />
        <About />
        <VideoTestimonials />
        <Pricing />
        <Features />
        <Community />
        <Faq />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
