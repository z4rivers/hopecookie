import { Container } from '../ui';

export function Concept() {
  return (
    <section data-figma="Section/Concept" className="py-16 bg-hc-warm-white">
      <Container>
        <h2 data-figma="Concept/Heading" className="font-heading text-3xl text-hc-espresso mb-6">
          The Concept
        </h2>
        <p data-figma="Concept/Description" className="text-lg text-hc-brown-butter max-w-2xl">
          A coffee-paired fortune cookie with a cat face, cat-voiced fortunes, and a digital bridge to adoptable shelter cats.
        </p>
      </Container>
    </section>
  );
}
