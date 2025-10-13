import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Footer from '@/components/resumatic/footer';
import { Button } from '@/components/ui/button';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the Resumatic team. We welcome your questions, feedback, and suggestions about our free online resume builder.',
};


export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle className="text-3xl font-headline text-center">Contact Us</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              We'd love to hear from you! Whether you have a question about features, trials, pricing, need a demo, or anything else, our team is ready to answer all your questions.
            </p>
            <p>
              The best way to reach us is by email. Please send your inquiries to:
            </p>
            <div className="text-center my-4">
              <Button asChild variant="link" className="text-lg text-primary">
                <a href="mailto:mukeshsingh.negi07@gmail.com">mukeshsingh.negi07@gmail.com</a>
              </Button>
            </div>
            <p>
              We do our best to respond to all emails within 24-48 business hours.
            </p>
            <p>
              You can also follow our journey or contribute to the project on GitHub.
            </p>
             <div className="text-center my-4">
              <Button asChild variant="outline">
                <a href="https://github.com/negirox/resumatic" target="_blank" rel="noopener noreferrer">Visit our GitHub</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
