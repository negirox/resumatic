
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Footer from '@/components/resumatic/footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Resumatic',
  description: 'Learn about the story and mission behind Resumatic, a free online resume builder dedicated to helping job seekers create professional resumes with ease.',
};


export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <Card className="max-w-3xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline">About Resumatic</CardTitle>
            <CardDescription className="pt-2">An innovative and completely free online resume maker built to help people present their best selves to the world.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              In today’s competitive job market, we understand that first impressions matter. A clean, well-structured resume can open doors — and that’s exactly what Resumatic delivers. Our platform empowers students, professionals, and job seekers to design elegant, ATS-friendly resumes without worrying about formatting or complex tools.
            </p>
            <p>
              With real-time live preview, modern templates, and one-click PDF export, creating a professional resume has never been this simple. No subscriptions, no hidden fees — just pure, accessible technology for everyone.
            </p>

            <div className="space-y-4 pt-4">
              <h3 className="text-2xl font-semibold text-foreground text-center">👨‍💻 The Story Behind Resumatic</h3>
              <p>
                Resumatic was created by Mukesh Singh Negi, a passionate software engineer who believes that technology should make life easier — not harder.
              </p>
              <p>
                During his professional journey, Mukesh noticed how many talented people struggled to showcase their skills simply because resume tools were either expensive or overly complicated. Driven by the idea of making career building accessible to all, he built Resumatic — a free, open platform for everyone to create, share, and grow confidently.
              </p>
            </div>

            <div className="text-center pt-4">
              <p className="text-lg font-semibold text-foreground">Our vision is simple:</p>
              <p className="text-primary italic">Empower every individual to tell their story with confidence and clarity.</p>
            </div>

          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
