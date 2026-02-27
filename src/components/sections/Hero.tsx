import { Container } from '../ui';

export function Hero() {
  return (
    <section data-figma="Section/Hero" className="py-20">
      <Container className="text-center">
        <h1 data-figma="Hero/Heading" className="font-heading text-5xl text-hc-espresso">
          Hope Cookie
        </h1>
        <p data-figma="Hero/Tagline" className="text-xl text-hc-brown-butter mt-4">
          A little hope with your coffee.
        </p>
      </Container>
    </section>
  );
}
