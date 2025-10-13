
'use client';
import { Metadata } from 'next';
import ResumeForm from '@/components/resumatic/resume-form';
import ResumePreview from '@/components/resumatic/resume-preview';
import Footer from '@/components/resumatic/footer';
import { ResumeProvider } from '@/contexts/resume-context';

// Note: Metadata in client components is not supported directly by Next.js for SEO.
// It is better to set this in a server component or layout if possible.
// This is here for organizational purposes.
export const metadata: Metadata = {
  title: 'Build Your Resume',
  description: 'Start creating your professional resume. Fill in your details, choose a template, and see your resume update in real-time.',
};

export default function ResumaticPage() {
  return (
    <ResumeProvider>
      <div className="flex flex-col min-h-screen bg-background">
        <div className="flex-1 w-full max-w-screen-2xl mx-auto p-4 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="w-full">
              <ResumeForm />
            </div>
            <div className="w-full lg:sticky lg:top-24">
              <ResumePreview />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </ResumeProvider>
  );
}
