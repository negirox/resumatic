import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 border-t">
      <div className="w-full max-w-screen-2xl mx-auto p-4 md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <Link href="/" className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse">
            <span className="self-center text-2xl font-headline font-bold whitespace-nowrap text-primary">Resumatic</span>
          </Link>
          <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-muted-foreground sm:mb-0">
            <li>
              <Link href="/about" className="hover:underline me-4 md:me-6">About</Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:underline me-4 md:me-6">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline">Contact</Link>
            </li>
          </ul>
        </div>
        <hr className="my-6 border-border sm:mx-auto lg:my-8" />
        <span className="block text-sm text-muted-foreground sm:text-center">© {currentYear} <a href="https://github.com/negirox" target="_blank" rel="noopener noreferrer" className="hover:underline">Resumatic™</a>. All Rights Reserved.</span>
      </div>
    </footer>
  );
}
