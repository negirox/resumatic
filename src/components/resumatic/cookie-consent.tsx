'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Cookie } from 'lucide-react';

const CONSENT_KEY = 'resumatic-cookie-consent';
const ADSENSE_CLIENT_ID = 'ca-pub-9187440931404634';

type ConsentValue = 'accepted' | 'declined';

function loadAdsenseScript() {
  if (document.getElementById('adsbygoogle-script')) return;
  const script = document.createElement('script');
  script.id = 'adsbygoogle-script';
  script.async = true;
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;
  script.crossOrigin = 'anonymous';
  document.head.appendChild(script);
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(CONSENT_KEY);
    } catch {
      // localStorage unavailable (private mode, blocked storage) — treat as no decision yet
    }

    if (stored === 'accepted') {
      loadAdsenseScript();
    } else if (stored !== 'declined') {
      setVisible(true);
    }
  }, []);

  const setConsent = (value: ConsentValue) => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // ignore storage failures — the choice still applies for this page load
    }
    if (value === 'accepted') {
      loadAdsenseScript();
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
    >
      <div className="container mx-auto flex flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="flex items-start gap-3">
          <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <p className="text-sm text-muted-foreground">
            We use cookies to run this site and, with your consent, to show ads via Google AdSense
            and measure performance. Your resume data always stays in your browser. See our{' '}
            <Link href="/privacy" className="underline hover:text-primary">
              Privacy Policy
            </Link>{' '}
            for details.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 self-end md:self-auto">
          <Button variant="outline" size="sm" onClick={() => setConsent('declined')}>
            Decline
          </Button>
          <Button size="sm" onClick={() => setConsent('accepted')}>
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
