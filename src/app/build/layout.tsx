'use client';

import { ResumeProvider } from '@/contexts/resume-context';

export default function BuildLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ResumeProvider>{children}</ResumeProvider>;
}
