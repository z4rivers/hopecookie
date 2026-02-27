import { Container } from '../ui';

export function Header() {
  return (
    <header data-figma="Header" className="py-4">
      <Container className="flex items-center justify-between">
        <span data-figma="Header/Logo" className="font-heading text-xl text-hc-espresso">
          Hope Cookie
        </span>
        <nav data-figma="Header/Nav">
        </nav>
      </Container>
    </header>
  );
}
