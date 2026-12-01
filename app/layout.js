import { Geist_Mono } from 'next/font/google';
import I18nProvider from '../src/components/I18nProvider';
import Layout from '../src/components/Layout';
import { HOME_DESCRIPTION, HOME_TITLE, JsonLd, SITE_URL, organizationLd, websiteLd } from '../src/utils/seo';
import '../src/styles/index.css';

const geistMono = Geist_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const metadata = {
  title: {
    default: HOME_TITLE,
    template: '%s | Vreva',
  },
  description: HOME_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: 'website',
    locale: 'hr_HR',
    siteName: 'Vreva',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Vreva — izrada web stranica i softvera',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="hr" className={geistMono.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){var t=localStorage.getItem('theme');document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light');})();` }} />
        {/* The hero headline's weight; preloading lets it start with the HTML
            instead of waiting for the stylesheet. Only one, so it doesn't
            crowd out the LCP image. */}
        <link rel="preload" href="/fonts/helvetica-neue/HelveticaNeue-500.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#f4f4f0" />
        <JsonLd nodes={[organizationLd, websiteLd]} />
      </head>
      <body>
        <I18nProvider>
          <Layout>{children}</Layout>
        </I18nProvider>
      </body>
    </html>
  );
}
