import Link from 'next/link';
import { Container } from './Container';
import { MainNav } from '../nav/MainNav';

export function SiteHeader() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <Container>
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="text-2xl font-bold text-primary-600">
            Nigerian News
          </Link>
          <MainNav />
        </div>
      </Container>
    </header>
  );
}
