import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Footer from '@/components/resumatic/footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read the Privacy Policy for Resumatic. We are committed to protecting your data, which is stored locally in your browser and never sent to our servers.',
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle className="text-3xl font-headline text-center">Privacy Policy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
            <h3 className="font-semibold text-foreground">1. Data Storage</h3>
            <p>
              Your privacy is our top priority. All resume data you enter into Resumatic is stored directly in your web browser's local storage. This means your data remains on your computer and is never sent to or stored on our servers. You have full control over your information.
            </p>

            <h3 className="font-semibold text-foreground">2. Data Collection</h3>
            <p>
              We do not collect any personal information, resume data, or usage analytics. The application is designed to be completely client-side, ensuring that your activities remain private.
            </p>

            <h3 className="font-semibold text-foreground">3. Cookies</h3>
            <p>
              Resumatic does not use cookies for tracking or advertising purposes. The only data saved in your browser is the resume information you provide, which is managed through local storage.
            </p>

            <h3 className="font-semibold text-foreground">4. Third-Party Services</h3>
            <p>
              The application is self-contained and does not rely on third-party services for its core functionality. All processing and storage happens locally in your browser. We utilize Google Fonts to provide a range of font options for your resumes.
            </p>

            <h3 className="font-semibold text-foreground">5. Changes to This Policy</h3>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on this page. We encourage you to review this policy periodically.
            </p>
             <p className="text-sm pt-4">
              Last updated: October 2024
            </p>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
