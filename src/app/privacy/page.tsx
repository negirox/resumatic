import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Footer from '@/components/resumatic/footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read the Privacy Policy for Resumatic, including how we use cookies, Google AdSense, and your rights under GDPR and CCPA.',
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
            <p>
              This Privacy Policy explains how Resumatic ("we", "us") handles information when you use{' '}
              <span className="text-foreground">resumatic.app</span>. We built Resumatic to keep your resume
              data private by design, and this policy also explains the advertising and cookie technology
              used to keep the service free.
            </p>

            <h3 className="font-semibold text-foreground">1. Your Resume Data</h3>
            <p>
              All resume content you type into Resumatic — your name, work history, education, and any other
              details — is stored directly in your browser's local storage. It is never uploaded, transmitted
              to, or stored on our servers. Clearing your browser data or local storage will permanently delete
              it, since we keep no copy.
            </p>

            <h3 className="font-semibold text-foreground">2. Cookies and Similar Technologies</h3>
            <p>
              Resumatic itself does not require cookies to function. However, once you accept cookies via our
              consent banner, we and our advertising partner (Google) may set cookies and use similar
              technologies to:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Serve and measure advertisements through Google AdSense</li>
              <li>Personalize ads based on your prior visits to this or other websites</li>
              <li>Understand aggregate site usage to improve the product</li>
            </ul>
            <p>
              If you click "Decline" on the cookie banner, we do not load the AdSense script and no
              advertising cookies are set for that session. You can change your choice at any time by clearing
              your browser's site data for resumatic.app and reloading the page.
            </p>

            <h3 className="font-semibold text-foreground">3. Google AdSense &amp; Third-Party Advertising</h3>
            <p>
              We use Google AdSense to display advertising on Resumatic. Google, as a third-party vendor, uses
              cookies (including the DoubleClick cookie) to serve ads based on your visits to this site and
              other sites on the internet. Google's use of advertising cookies enables it and its partners to
              serve ads based on your visit to this site and/or other sites.
            </p>
            <p>
              You may opt out of personalized advertising by visiting{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-primary"
              >
                Google Ads Settings
              </a>
              . You can also opt out of some third-party vendors' use of cookies for personalized advertising
              by visiting{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-primary"
              >
                www.aboutads.info
              </a>
              .
            </p>

            <h3 className="font-semibold text-foreground">4. Other Third-Party Services</h3>
            <p>
              We use Google Fonts to load typefaces used in the app and resume templates. Loading a font may
              cause your browser to make a request to Google's font servers. We do not use any analytics,
              tracking, or advertising service beyond what is described in this policy.
            </p>

            <h3 className="font-semibold text-foreground">5. Your Rights (GDPR &amp; CCPA)</h3>
            <p>
              If you are located in the European Economic Area, UK, or California, you may have rights
              regarding personal data collected via cookies, including the right to access, delete, or object
              to processing, and the right to opt out of the "sale" or "sharing" of personal information as
              those terms are defined under CCPA. Because Resumatic does not collect or store your resume data
              on our servers, most of these rights are exercised directly through the cookie banner and the
              Google opt-out links above. For any other request, contact us using the details on our{' '}
              <Link href="/contact" className="underline hover:text-primary">
                Contact page
              </Link>
              .
            </p>

            <h3 className="font-semibold text-foreground">6. Children's Privacy</h3>
            <p>
              Resumatic is not directed at children under 13, and we do not knowingly collect information from
              children.
            </p>

            <h3 className="font-semibold text-foreground">7. Changes to This Policy</h3>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with
              a revised "last updated" date.
            </p>
            <p className="text-sm pt-4">Last updated: August 2026</p>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
