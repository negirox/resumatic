
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import type { Metadata } from 'next';
import Header from '@/components/resumatic/header';

export const metadata: Metadata = {
  title: 'About Resumatic',
  description: 'Learn about the story and mission behind Resumatic, a free online resume builder dedicated to helping job seekers create professional resumes with ease.',
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="max-w-4xl mx-auto">
          <Card className="mb-12">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl md:text-4xl font-headline">About Resumatic</CardTitle>
              <CardDescription className="pt-2 text-lg">
                Empowering Job Seekers with Free, Professional Tools
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                In today’s competitive job market, a standout resume is more critical than ever. Resumatic was born from a simple idea: everyone deserves access to high-quality tools to build their career, without barriers. We provide an intuitive, powerful, and completely free online resume builder to help you make the best first impression.
              </p>
              <p>
                Our platform empowers students, professionals, and career-changers to design elegant, ATS-friendly resumes in minutes. With a real-time live preview, modern templates, and one-click exports, creating a professional resume has never been this simple. No subscriptions, no hidden fees, no watermarks—just pure, accessible technology for everyone.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">The Story Behind Resumatic</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Resumatic was created by <a href="https://github.com/negirox" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Mukesh Singh Negi</a>, a passionate software engineer who believes that technology should make life easier, not harder.
                </p>
                <p>
                  During his professional journey, Mukesh noticed how many talented people struggled to showcase their skills simply because existing resume tools were either expensive, complicated, or cluttered with ads. Driven by the idea of democratizing career-building tools, he built Resumatic as a free, open platform for everyone to create, share, and grow with confidence.
                </p>
              </div>
            </div>
             <div className="bg-muted/50 p-8 rounded-lg text-center">
                <h3 className="text-xl font-semibold text-foreground mb-2">Our Vision</h3>
                <p className="text-primary italic text-lg">
                  "Empower every individual to tell their professional story with confidence and clarity."
                </p>
             </div>
          </div>
          
          <div className="text-center">
             <Button asChild>
                <Link href="/build">Start Building Your Resume</Link>
            </Button>
          </div>

        </div>
      </div>
    </div>
  );
}
