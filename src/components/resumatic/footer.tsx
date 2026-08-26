import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const columns = [
    {
      title: 'Product',
      links: [
        { label: 'Resume Builder', href: '/build' },
        { label: 'Resume Guides', href: '/blog' },
        { label: 'FAQ', href: '/faq' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
      ],
    },
  ];

  return (
    <footer className="bg-muted/50 border-t">
      <div className="w-full max-w-screen-2xl mx-auto px-4 py-10 md:px-8 md:py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-xl font-headline font-bold text-primary">
              Resumatic
            </Link>
            <p className="mt-2 text-sm text-muted-foreground max-w-xs">
              A free online resume builder. Build, customize, and export a professional resume in minutes —
              no account required.
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-foreground">{column.title}</h3>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 border-t flex flex-col-reverse items-center gap-4 sm:flex-row sm:justify-between">
          <span className="text-sm text-muted-foreground text-center sm:text-left">
            © {currentYear}{' '}
            <a
              href="https://github.com/negirox"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Resumatic™
            </a>
            . All Rights Reserved.
          </span>
          <a
            href="https://github.com/negirox/resumatic"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-primary hover:underline"
          >
            View on GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
