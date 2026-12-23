import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import '@fontsource-variable/open-sans/wght.css';
import '@fontsource/poppins/latin-700.css';
import './globals.css';
import { Footer, Header } from '@/components/chrome';
import { PlanStickyButton } from '@/components/plan-sticky-button';
import { TourTracking } from '@/components/tour-tracking';
import { description, name, origin, socialImage } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: 'Corcovado National Park Trip Planner', template: `%s | ${name}` },
  description,
  applicationName: name,
  icons: { icon: '/icon.svg' },
  openGraph: { type: 'website', siteName: name, locale: 'en_US', images: [socialImage] },
  twitter: { card: 'summary_large_image', images: [socialImage] },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${origin}/#website`, url: origin, name, description, inLanguage: 'en', publisher: { '@id': `${origin}/#publisher` } },
    { '@type': 'Organization', '@id': `${origin}/#publisher`, url: origin, name, description: 'Independent travel planning platform for Corcovado National Park, Costa Rica.' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#content">Skip to content</a>
        <Header />
        <main id="content">{children}</main>
        <TourTracking />
        <Footer />
        <PlanStickyButton />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
