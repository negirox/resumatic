import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import Header from '@/components/resumatic/header';
import { ResumeProvider } from '@/contexts/resume-context';

export const metadata: Metadata = {
  title: {
    default: 'Resumatic: Free Online Resume Builder',
    template: '%s | Resumatic',
  },
  description: 'Create a professional resume in minutes with Resumatic, a free and easy-to-use online resume builder. Choose from modern templates, customize styles, and export as PDF or DOCX.',
  keywords: ['resume builder', 'free resume maker', 'online resume', 'professional resume', 'cv maker', 'Resumatic'],
  authors: [{ name: 'Mukesh Singh Negi', url: 'https://github.com/negirox' }],
  creator: 'Mukesh Singh Negi',
  publisher: 'Resumatic',
  openGraph: {
    title: 'Resumatic: Free Online Resume Builder',
    description: 'Build a standout resume for free. Choose a template, fill in your details, and download your professional resume.',
    url: 'https://www.resumatic.app',
    siteName: 'Resumatic',
    images: [
      {
        url: 'https://www.resumatic.app/og-image.png', // It's good practice to have an OG image
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resumatic: Free Online Resume Builder',
    description: 'Create your professional resume in minutes with multiple templates and easy export options.',
    // creator: '@yourtwitterhandle', // Add your Twitter handle if you have one
    images: ['https://www.resumatic.app/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <meta name="google-adsense-account" content="ca-pub-9187440931404634"></meta>
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=PT+Sans:wght@700&family=Roboto:wght@400;500;700&family=Lato:wght@400;700&family=Open+Sans:wght@400;700&family=Merriweather:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9187440931404634"
     crossOrigin="anonymous"></script>
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ResumeProvider>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1">
                {children}
              </main>
            </div>
            <Toaster />
          </ResumeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
