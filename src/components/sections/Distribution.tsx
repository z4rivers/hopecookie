import { Container } from '../ui';

export function Distribution() {
  return (
    <section data-figma="Section/Distribution" className="py-16">
      <Container>
        <h2 data-figma="Distribution/Heading" className="font-heading text-3xl text-hc-espresso mb-8 text-center">
          Where to Find Us
        </h2>
        <div data-figma="Distribution/Channels" className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {[
            { id: 'coffee-shops', title: 'Coffee Shops', description: 'Small display box at the register. Impulse buy while waiting for your order.' },
            { id: 'gift-shops', title: 'Gift & Pet Shops', description: 'A perfect low-cost gift for any cat person.' },
            { id: 'online', title: 'Online', description: 'Subscription boxes, seasonal gift sets, bulk orders for cat rescue fundraisers.' },
            { id: 'shelters', title: 'Shelter Partnerships', description: 'Co-branded Hope Cookies at adoption events.' },
          ].map(({ id, title, description }) => (
            <div key={id} data-figma={`Distribution/${id}`} className="p-6 rounded-xl bg-hc-warm-white">
              <h3 className="font-heading text-lg text-hc-espresso mb-2">{title}</h3>
              <p className="text-hc-brown-butter text-sm">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
