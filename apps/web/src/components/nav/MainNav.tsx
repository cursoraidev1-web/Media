import Link from 'next/link';

export function MainNav() {
  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Politics', href: '/category/politics' },
    { label: 'Business', href: '/category/business' },
    { label: 'Sports', href: '/category/sports' },
    { label: 'Entertainment', href: '/category/entertainment' },
    { label: 'Investigations', href: '/investigations' },
  ];

  return (
    <nav className="hidden md:flex items-center gap-6">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
        >
          {item.label}
        </Link>
      ))}
      <Link
        href="/search"
        className="text-gray-700 hover:text-primary-600"
        aria-label="Search"
      >
        🔍
      </Link>
    </nav>
  );
}
