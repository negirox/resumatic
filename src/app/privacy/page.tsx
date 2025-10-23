
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ShieldCheck, ServerOff, Cookie, Users } from 'lucide-react';
import type { Metadata } from 'next';
import Header from '@/components/resumatic/header';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read the Privacy Policy for Resumatic. We are committed to protecting your data, which is stored locally in your browser and never sent to our servers.',
};

const policyPoints = [
  {
    icon: <ServerOff className="h-8 w-8 text-primary" />,
    title: 'Your Data Stays With You',
    text: "All resume data you enter into Resumatic is stored directly in your web browser's local storage. This means your information never leaves your computer. We do not have access to it, and it is never sent to or stored on our servers."
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'No Personal Information Collected',
    text: "We do not require you to create an account, and we do not collect any personal information like your name, email, or IP address. Our platform is designed to be completely anonymous and client-side."
  },
  {
    icon: <Cookie className="h-8 w-8 text-primary" />,
    title: 'No Tracking Cookies',
    text: "Resumatic does not use cookies for tracking, analytics, or advertising purposes. The only data saved in your browser is the resume information you provide, which is managed through local storage for your convenience."
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Third-Party Services',
    text: "The application is self-contained and does not rely on third-party services for its core functionality. We do utilize Google Fonts to provide a wide range of font options for your resume, but this does not involve tracking your personal data."
  }
];

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <Card className="max-w-4xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline">Privacy You Can Trust</CardTitle>
            <CardDescription className="pt-2 text-lg">
              Your privacy is fundamental to how we built Resumatic.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 text-muted-foreground leading-relaxed">
            <div className="grid md:grid-cols-2 gap-8">
              {policyPoints.map(point => (
                <div key={point.title} className="flex flex-col items-center text-center p-4">
                  {point.icon}
                  <h3 className="text-xl font-semibold text-foreground mt-4 mb-2">{point.title}</h3>
                  <p>{point.text}</p>
                </div>
              ))}
            </div>
            <div className="border-t pt-8 space-y-4">
                <h3 className="font-semibold text-foreground text-center">Changes to This Policy</h3>
                <p className="text-center">
                We may update this Privacy Policy from time to time. Any changes will be posted on this page. We encourage you to review this policy periodically to stay informed.
                </p>
                <p className="text-sm text-center text-muted-foreground/80 pt-4">
                Last updated: October 2024
                </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
