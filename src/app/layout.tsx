import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import Header from '@/components/resumatic/header';
import CookieConsent from '@/components/resumatic/cookie-consent';
import StructuredData from '@/components/resumatic/structured-data';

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
    // Social preview image is generated automatically from src/app/opengraph-image.tsx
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
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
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
        <StructuredData />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              {children}
            </main>
          </div>
          <Toaster />
          <CookieConsent />
        </ThemeProvider>
      </body>
    </html>
  );
}
