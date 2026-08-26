import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import {
  FileText,
  Palette,
  Download,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ClipboardList,
  LayoutTemplate,
  FileDown,
} from 'lucide-react';
import Footer from '@/components/resumatic/footer';

const features = [
  {
    icon: <FileText className="h-10 w-10 text-primary" />,
    title: 'Multiple Templates',
    description: 'Choose from eight resume templates, including Modern, Professional, Executive, and Elegant.',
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

const steps = [
  {
    icon: <ClipboardList className="h-8 w-8 text-primary" />,
    title: '1. Fill In Your Details',
    description: 'Add your experience, education, skills, and projects using a guided, section-by-section form.',
  },
  {
    icon: <LayoutTemplate className="h-8 w-8 text-primary" />,
    title: '2. Pick a Template',
    description: 'Preview your content live across eight ATS-friendly templates and switch anytime.',
  },
  {
    icon: <FileDown className="h-8 w-8 text-primary" />,
    title: '3. Export & Apply',
    description: 'Download a polished PDF or DOCX in seconds and start submitting applications.',
  },
];

const whyUs = [
  {
    icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    title: 'Privacy by design',
    description: "Your resume data stays in your browser's local storage — never uploaded to a server.",
  },
  {
    icon: <Sparkles className="h-6 w-6 text-primary" />,
    title: 'No account, no paywall',
    description: 'Every template and export option is free. No sign-up, no credit card, no trial limits.',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-foreground">
            Create a Professional Resume in Minutes
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Build a standout, ATS-friendly resume with our free tool. Choose a template, fill in your
            details, and download your resume — no account required.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild size="lg" className="font-semibold">
              <Link href="/build">Create Your Resume Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-semibold">
              <Link href="/blog">Read Resume Guides</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="w-full py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center text-foreground">
            How It Works
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-1 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.title} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-16 md:py-20 bg-muted/30">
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

      {/* Why Resumatic */}
      <section className="w-full py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center text-foreground">
            Why Choose Resumatic
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-1 md:grid-cols-2">
            {whyUs.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-headline font-bold text-foreground">
            Ready to build your resume?
          </h2>
          <p className="mt-3 text-muted-foreground">
            It takes just a few minutes to go from a blank page to a polished, downloadable resume.
          </p>
          <div className="mt-6">
            <Button asChild size="lg" className="font-semibold">
              <Link href="/build">
                Get Started for Free <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
