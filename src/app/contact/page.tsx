import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Github } from 'lucide-react';
import type { Metadata } from 'next';
import Header from '@/components/resumatic/header';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the Resumatic team. We welcome your questions, feedback, and suggestions about our free online resume builder.',
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <Card className="max-w-3xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline">Get in Touch</CardTitle>
            <CardDescription className="pt-2">
              We'd love to hear from you! Your feedback helps us improve Resumatic for everyone.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 text-muted-foreground leading-relaxed">
            <div>
              <h3 className="font-semibold text-foreground text-center mb-2">Feedback & Support</h3>
              <p className="text-center">
                Have a question, suggestion, or encountered a bug? The best way to reach us for support or to share your ideas is by sending an email. We do our best to respond to all inquiries within 24-48 business hours.
              </p>
              <div className="text-center my-4">
                <Button asChild variant="default">
                  <a href="mailto:mukeshsingh.negi07@gmail.com" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email Us
                  </a>
                </Button>
              </div>
            </div>

            <div className="border-t pt-8">
              <h3 className="font-semibold text-foreground text-center mb-2">Contribute & Collaborate</h3>
              <p className="text-center">
                Resumatic is an open-source project. If you're a developer and want to contribute, we welcome you to check out our repository, open issues, and submit pull requests on GitHub.
              </p>
              <div className="text-center my-4">
                <Button asChild variant="outline">
                  <a href="https://github.com/negirox/resumatic" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <Github className="h-4 w-4" />
                    Visit our GitHub
                  </a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
