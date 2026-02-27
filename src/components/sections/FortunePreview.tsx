import { useState } from 'react';
import { Container, Card, Button } from '../ui';

export function FortunePreview() {
  const [fortune] = useState('Know your worth. Then add tax.');

  return (
    <section data-figma="Section/FortunePreview" className="py-16">
      <Container className="text-center">
        <h2 data-figma="FortunePreview/Heading" className="font-heading text-3xl text-hc-espresso mb-8">
          Sample Fortunes
        </h2>
        <Card variant="fortune" className="max-w-md mx-auto p-8">
          <p data-figma="FortunePreview/Fortune" className="font-fortune text-xl text-hc-espresso italic">
            &ldquo;{fortune}&rdquo;
          </p>
        </Card>
        <Button variant="secondary" className="mt-6">
          Crack Another
        </Button>
      </Container>
    </section>
  );
}
