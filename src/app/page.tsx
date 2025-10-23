
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { FileText, Palette, Download, CheckCircle, Edit, Printer } from 'lucide-react';
import Footer from '@/components/resumatic/footer';
import Header from '@/components/resumatic/header';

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

const howItWorks = [
    {
      icon: <Edit className="h-8 w-8 text-primary" />,
      title: '1. Fill in Your Details',
      description: 'Easily enter your personal information, work experience, education, and skills. Our guided forms make it simple.',
    },
    {
      icon: <Palette className="h-8 w-8 text-primary" />,
      title: '2. Choose & Customize',
      description: 'Select a professional template and customize the accent color and font to fit your style. See your changes in real-time.',
    },
    {
      icon: <Printer className="h-8 w-8 text-primary" />,
      title: '3. Export and Share',
      description: 'Download your polished resume as a PDF or DOCX, ready to be sent to recruiters and land your next job.',
    },
  ];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-foreground">
            Create a Professional Resume in Minutes
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Build a standout resume with our easy-to-use tool. Choose a template, fill in your details, and download your resume for free. No ads, no watermarks.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="font-semibold">
              <Link href="/build">Create Your Resume Now</Link>
            </Button>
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

      {/* How It Works Section */}
      <section className="w-full py-20 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center text-foreground">How It Works</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {howItWorks.map((step) => (
              <div key={step.title} className="text-center">
                <div className="flex justify-center mb-4">{step.icon}</div>
                <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials or Social Proof */}
      <section className="w-full py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
             <h2 className="text-3xl md:text-4xl font-headline font-bold text-center text-foreground">Why Resumatic?</h2>
            <ul className="mt-8 max-w-2xl mx-auto text-left space-y-4 text-muted-foreground">
                <li className="flex items-start gap-4">
                    <CheckCircle className="h-6 w-6 text-green-500 mt-1 shrink-0"/>
                    <span><strong className="text-foreground">Completely Free:</strong> No hidden fees, no subscriptions. Create unlimited resumes without any cost.</span>
                </li>
                <li className="flex items-start gap-4">
                    <CheckCircle className="h-6 w-6 text-green-500 mt-1 shrink-0"/>
                    <span><strong className="text-foreground">Privacy-Focused:</strong> Your data is yours. Everything is stored locally in your browser and never sent to our servers.</span>
                </li>
                <li className="flex items-start gap-4">
                    <CheckCircle className="h-6 w-6 text-green-500 mt-1 shrink-0"/>
                    <span><strong className="text-foreground">Instant Live Preview:</strong> See your resume come to life as you type, ensuring perfect formatting every time.</span>
                </li>
            </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="w-full py-20 md:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Ready to Land Your Dream Job?</h2>
          <p className="mt-4 max-w-xl mx-auto text-lg">
            Start building a professional resume that gets results.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" variant="secondary" className="font-semibold">
              <Link href="/build">Build My Resume for Free</Link>
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
