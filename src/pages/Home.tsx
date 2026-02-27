import { Header } from '../components/layout/Header';
import { Hero, Concept, FortunePreview, HowItWorks, Distribution, CTA, Footer } from '../components/sections';

export function Home() {
  return (
    <div data-figma="Page/Home">
      <Header />
      <main>
        <Hero />
        <Concept />
        <FortunePreview />
        <HowItWorks />
        <Distribution />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
