
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { FileText, Palette, Download, Share2 } from 'lucide-react';
import Header from '@/components/resumatic/header';
import Footer from '@/components/resumatic/footer';
import Image from 'next/image';

const features = [
  {
    icon: <FileText className="h-10 w-10 text-primary" />,
    title: 'Multiple Templates',
    description: 'Choose from a variety of clean, professional, and modern resume templates.',
  },
  {
    icon: <Palette className="h-10 w-10 text-primary" />,
    title: 'Easy Customization',
    description: 'Customize fonts, colors, and layouts to match your personal brand instantly.',
  },
  {
    icon: <Download className="h-10 w-10 text-primary" />,
    title: 'PDF & DOCX Export',
    description: 'Download your resume as a high-quality PDF or an editable DOCX file.',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-32 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-foreground">
              Create a Professional Resume in Minutes
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Build a standout resume with our easy-to-use tool. Choose a template, fill in your details, and download your resume for free.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="font-semibold">
                <Link href="/build">Create Your Resume Now</Link>
              </Button>
            </div>
             <div className="mt-16">
                <Image 
                    src="https://storage.googleapis.com/aifire.co/images/yLgVAnJcQb.png"
                    alt="Resumatic Screenshot"
                    width={1200}
                    height={700}
                    className="rounded-lg shadow-2xl mx-auto"
                    data-ai-hint="resume builder screenshot"
                />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="w-full py-20 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-center text-foreground">
              Features to Help You Succeed
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-1 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8">
                    <div className="flex justify-center mb-4">{feature.icon}</div>
                    <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-2 text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
