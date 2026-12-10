import { HeroSection } from "./_components/hero-section";
import { Ticker } from "./_components/ticker";
import { Services } from "./_components/services";
import { Process } from "./_components/process";
import { Testimonials } from "./_components/testimonials";
import { NewsLetter } from "./_components/news-letter";
import { CTA } from "./_components/call-to-action";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <Ticker />
      <Services />
      <Process />
      <Testimonials />
      <NewsLetter />
      <CTA />
    </main>
  );
}
