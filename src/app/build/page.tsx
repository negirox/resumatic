
'use client';

import Header from '@/components/resumatic/header';
import ResumeForm from '@/components/resumatic/resume-form';
import ResumePreview from '@/components/resumatic/resume-preview';
import Footer from '@/components/resumatic/footer';
import { ResumeProvider } from '@/contexts/resume-context';

export default function ResumaticPage() {
  return (
    <ResumeProvider>
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1 w-full max-w-screen-2xl mx-auto p-4 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="w-full">
              <ResumeForm />
            </div>
            <div className="w-full lg:sticky lg:top-24">
              <ResumePreview />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </ResumeProvider>
  );
}
