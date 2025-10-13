import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/resumatic/header';
import Footer from '@/components/resumatic/footer';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
          <Card className="max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle className="text-3xl font-headline text-center">About Resumatic</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Resumatic is a modern, intuitive resume builder that helps you create professional and visually appealing resumes with ease. Born from the idea that crafting a resume should be a creative and empowering process, not a tedious chore.
              </p>
              <p>
                Our mission is to provide job seekers with the tools they need to stand out. With a variety of professional templates, real-time previews, and dynamic customization options, Resumatic streamlines the job application process, helping you put your best foot forward.
              </p>
              <p>
                Built with a modern tech stack including Next.js, React, and Tailwind CSS, we are continuously working to improve and add new features to make your resume-building experience even better.
              </p>
              <p className="text-center pt-4">
                Thank you for using Resumatic. We wish you the best of luck in your career journey!
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
