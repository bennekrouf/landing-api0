import "./globals.css";
import "./svg.css";

import ConsentBanner from '@/components/ConsentBanner';
import { ThemeProvider } from "@/components/theme/theme-provider";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToAnchor from "@/components/ScrollToAnchor";
import AppLinkSource from "@/components/AppLinkSource";

import PlausibleProvider from 'next-plausible'
import { Metadata } from 'next';
import { en } from '@/i18n/en';

// The English home page's title and description, kept in the copy file.
const SITE_TITLE = en.meta.title;
const SITE_DESCRIPTION = en.meta.description;

// What LinkedIn, X, Slack and the rest show when api0.ai is shared. The image
// is a static file (public/og.png, 1200×630): a link preview must never depend
// on a route that can fail. Pages with their own image (blog posts) override it.
// Drawn from scripts/og-image.html: the command to redraw it is at its top.
const SHARE_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'api0 — The Zero Trust layer for AI tool use. Every action runs as the person asking; the AI never sees a credential.',
};

export const metadata: Metadata = {
  // Resolves every relative URL below; without it Next falls back to localhost.
  metadataBase: new URL('https://api0.ai'),
  title: {
    template: '%s | API0',
    default: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: 'API0',
    url: '/',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE.url],
  },
  // Icons come from the file convention in src/app (favicon.ico, icon0.png,
  // icon1.png, apple-icon.png): Next emits each link with its real type and
  // size, which search engines (Brave, Google) need to pick a favicon.
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-title" content="api0" />
        {/* Script below provides a quick initial theme application for reduced flicker */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const storedTheme = localStorage.getItem('api0-theme');
                  if (storedTheme === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.setAttribute('data-theme', 'dark');
                  } else {
                    document.documentElement.classList.add('light');
                    document.documentElement.setAttribute('data-theme', 'light');
                  }
                } catch (e) {
                  console.error('Error applying theme:', e);
                }
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased">
        <PlausibleProvider domain="api0.ai" trackOutboundLinks>

          <ThemeProvider defaultTheme="light" storageKey="api0-theme">
            <div className="flex flex-col min-h-screen">
              <Navigation />
              <ScrollToAnchor />
              <AppLinkSource />
              <main className="flex-grow pt-16">
                {children}
              </main>
              <Footer />
            </div>
            {/* Renders nothing unless an advertising pixel is configured
                (NEXT_PUBLIC_META_PIXEL_ID) and the visitor has not yet
                answered. */}
            <ConsentBanner />
          </ThemeProvider>
        </PlausibleProvider>

      </body>
    </html>
  )
}
