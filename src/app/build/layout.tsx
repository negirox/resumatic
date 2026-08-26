import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Build Your Resume',
  description:
    'Fill in your details, choose from eight ATS-friendly templates, and export your resume as a PDF or DOCX — free, no account required.',
};

export default function BuildLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
