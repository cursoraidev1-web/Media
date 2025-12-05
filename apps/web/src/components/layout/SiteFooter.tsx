import Link from 'next/link';
import { Container } from './Container';

export function SiteFooter() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Nigerian News</h3>
            <p className="text-sm">
              Your trusted source for the latest news from Nigeria and around the world.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/advertise">Advertise</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/category/politics">Politics</Link>
              </li>
              <li>
                <Link href="/category/business">Business</Link>
              </li>
              <li>
                <Link href="/category/sports">Sports</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms of Service</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Nigerian News Platform. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
