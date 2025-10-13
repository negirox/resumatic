import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 border-t">
      <div className="w-full max-w-screen-2xl mx-auto p-4 md:py-8">
        <div className="flex items-center justify-center">
          <span className="text-sm text-muted-foreground text-center">© {currentYear} <a href="https://github.com/negirox" target="_blank" rel="noopener noreferrer" className="hover:underline">Resumatic™</a>. All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  );
}