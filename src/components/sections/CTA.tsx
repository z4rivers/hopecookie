import { Container, Button } from '../ui';

export function CTA() {
  return (
    <section data-figma="Section/CTA" className="py-20 bg-hc-espresso">
      <Container className="text-center">
        <h2 data-figma="CTA/Heading" className="font-heading text-3xl text-hc-cream mb-4">
          A little hope with your coffee.
        </h2>
        <p data-figma="CTA/Subtitle" className="text-hc-cookie-tan mb-8">
          The cookie is the envelope. The message is the product. The cat is the messenger.
        </p>
        <Button size="lg">Get Hope Cookies</Button>
      </Container>
    </section>
  );
}
