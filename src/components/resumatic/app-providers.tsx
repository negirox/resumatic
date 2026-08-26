'use client';

import { usePathname } from 'next/navigation';
import { ResumeProvider } from '@/contexts/resume-context';
import Header from './header';

/**
 * Wraps Header + page content in a single, shared ResumeProvider on /build.
 *
 * Header renders outside {children} in the root layout, and the /build page
 * renders its form/preview inside {children}. Both need to read and write
 * the SAME resume state (e.g. the template dropdown in Header must update
 * the preview rendered by the page). Previously each wrapped itself in its
 * own separate <ResumeProvider>, creating two disconnected React contexts —
 * changing the template in the header updated only the header's own copy of
 * state, never the preview. A single provider here fixes that.
 */
export default function AppProviders({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isBuildPage = pathname === '/build';

  const content = (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">{children}</main>
    </div>
  );

  return isBuildPage ? <ResumeProvider>{content}</ResumeProvider> : content;
}
