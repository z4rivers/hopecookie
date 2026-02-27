import { Container } from '../ui';

export function Footer() {
  return (
    <footer data-figma="Footer" className="py-8 border-t border-hc-cookie-tan/20">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-hc-brown-butter">
        <span data-figma="Footer/Copyright">&copy; {new Date().getFullYear()} Hope Cookie</span>
        <a data-figma="Footer/MaybeCatLink" href="https://maybecat.com" className="hover:text-hc-espresso transition-colors">
          Powered by MaybeCat
        </a>
      </Container>
    </footer>
  );
}
