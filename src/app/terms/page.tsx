import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Footer from '@/components/resumatic/footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The Terms of Service for using Resumatic, the free online resume builder.',
};

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle className="text-3xl font-headline text-center">Terms of Service</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              These Terms of Service ("Terms") govern your use of Resumatic (resumatic.app). By using the
              site, you agree to these Terms. If you do not agree, please do not use Resumatic.
            </p>

            <h3 className="font-semibold text-foreground">1. The Service</h3>
            <p>
              Resumatic is a free, client-side tool that helps you build and export a resume as a PDF or DOCX
              file. The service is provided "as is" for personal, non-commercial use in preparing your own job
              application materials.
            </p>

            <h3 className="font-semibold text-foreground">2. Your Content</h3>
            <p>
              You are solely responsible for the accuracy, legality, and content of any information you enter
              into Resumatic. Since resume data is stored only in your browser's local storage and never sent
              to our servers, we have no ability to view, back up, or recover it — you are responsible for
              exporting and saving your own copies.
            </p>

            <h3 className="font-semibold text-foreground">3. Acceptable Use</h3>
            <p>You agree not to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Use Resumatic for any unlawful purpose or to create fraudulent or misleading documents</li>
              <li>Attempt to disrupt, reverse-engineer, or interfere with the site's normal operation</li>
              <li>Use automated tools to scrape, overload, or abuse the service</li>
              <li>
                Interact with advertisements shown on the site in a fraudulent or automated manner, including
                clicking your own ads
              </li>
            </ul>

            <h3 className="font-semibold text-foreground">4. Advertising</h3>
            <p>
              Resumatic is supported by advertising served through Google AdSense. Ads help keep the tool free
              to use. See our{' '}
              <Link href="/privacy" className="underline hover:text-primary">
                Privacy Policy
              </Link>{' '}
              for details on the cookies and data involved.
            </p>

            <h3 className="font-semibold text-foreground">5. Intellectual Property</h3>
            <p>
              The Resumatic name, design, and underlying code are the property of their respective owners. You
              retain full ownership of the resume content you create.
            </p>

            <h3 className="font-semibold text-foreground">6. Disclaimer &amp; Limitation of Liability</h3>
            <p>
              Resumatic is provided without warranties of any kind, express or implied, including fitness for a
              particular purpose or non-infringement. We do not guarantee that using Resumatic will result in
              interviews or job offers. To the fullest extent permitted by law, we are not liable for any
              indirect, incidental, or consequential damages arising from your use of the service, including
              loss of data stored only in local browser storage.
            </p>

            <h3 className="font-semibold text-foreground">7. Changes to the Service or Terms</h3>
            <p>
              We may modify or discontinue features of Resumatic at any time, and may update these Terms
              periodically. Continued use of the site after changes constitutes acceptance of the revised
              Terms.
            </p>

            <h3 className="font-semibold text-foreground">8. Contact</h3>
            <p>
              Questions about these Terms can be sent to us via our{' '}
              <Link href="/contact" className="underline hover:text-primary">
                Contact page
              </Link>
              .
            </p>
            <p className="text-sm pt-4">Last updated: August 2026</p>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
