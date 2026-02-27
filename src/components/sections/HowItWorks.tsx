import { Container } from '../ui';

export function HowItWorks() {
  return (
    <section data-figma="Section/HowItWorks" className="py-16 bg-hc-warm-white">
      <Container>
        <h2 data-figma="HowItWorks/Heading" className="font-heading text-3xl text-hc-espresso mb-8 text-center">
          How It Works
        </h2>
        <div data-figma="HowItWorks/Steps" className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { step: '1', title: 'See the cat', description: "The cookie's natural shape — two pointed ears, round face — reads as a cat." },
            { step: '2', title: 'Crack it open', description: 'Read your cat-voiced fortune. Funny, weird, oddly wise, sometimes useless.' },
            { step: '3', title: 'Scan the code', description: 'QR code leads to maybecat.com — and real adoptable shelter cats.' },
          ].map(({ step, title, description }) => (
            <div key={step} data-figma={`HowItWorks/Step${step}`} className="text-center">
              <div data-figma="HowItWorks/StepNumber" className="text-4xl font-heading text-hc-accent mb-3">{step}</div>
              <h3 className="font-heading text-xl text-hc-espresso mb-2">{title}</h3>
              <p className="text-hc-brown-butter">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
