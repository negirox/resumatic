import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Footer from '@/components/resumatic/footer';
import { FileQuestion } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="flex-1 flex items-center justify-center px-4 py-20 md:py-32">
        <div className="text-center max-w-md">
          <div className="flex justify-center mb-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <FileQuestion className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-headline font-bold text-foreground">Page Not Found</h1>
          <p className="mt-3 text-muted-foreground">
            The page you're looking for doesn't exist or may have been moved.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild>
              <Link href="/">Back to Home</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/build">Build a Resume</Link>
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
