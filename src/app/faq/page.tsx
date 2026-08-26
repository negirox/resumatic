import Link from 'next/link';
import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import Footer from '@/components/resumatic/footer';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Answers to common questions about Resumatic: is it really free, is my data private, which file formats can I export, and more.',
};

const faqs = [
  {
    question: 'Is Resumatic really free?',
    answer:
      'Yes. Every template, section, and export option is free to use with no account, no subscription, and no hidden paywall. Resumatic is supported by unobtrusive advertising rather than fees.',
  },
  {
    question: 'Do I need to create an account?',
    answer:
      'No. Resumatic works entirely in your browser without sign-up. Just open the builder, fill in your details, and export your resume.',
  },
  {
    question: 'Is my resume data private?',
    answer:
      "Your resume content is stored only in your browser's local storage — it is never uploaded to our servers. That also means it stays on the device you used to create it, so export a PDF or DOCX copy if you want to keep or share it elsewhere. See our Privacy Policy for full details.",
  },
  {
    question: 'What file formats can I export?',
    answer:
      'You can download your finished resume as a print-ready PDF or as an editable DOCX (Word) file directly from the builder.',
  },
  {
    question: 'Are the templates ATS-friendly?',
    answer:
      'Yes. Resumatic templates use standard headings, single-column-friendly layouts, and clean text structure so applicant tracking systems (ATS) can parse your information correctly.',
  },
  {
    question: 'Can I switch templates after I start filling in my details?',
    answer:
      'Yes. Your content is separate from the template design, so you can switch between all eight templates — Modern, Professional, Clean, Creative, Minimalist, Executive, Compact, and Elegant — at any time without losing your entered information.',
  },
  {
    question: 'Will my resume data be lost if I close the tab?',
    answer:
      "No, as long as you use the same browser on the same device — your progress is saved automatically to local storage. Clearing your browser's site data or using a different browser/device will not carry your progress over, so export a copy once you're happy with it.",
  },
  {
    question: 'Does Resumatic work on mobile?',
    answer:
      'Yes, the site is responsive and usable on phones and tablets, though we recommend a larger screen for the most comfortable editing experience.',
  },
];

export default function FaqPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <Card className="max-w-3xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline">Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-foreground">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="text-center mt-10 space-y-3">
              <p className="text-muted-foreground">Still have a question?</p>
              <Button asChild variant="outline">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
