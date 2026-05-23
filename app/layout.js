import localFont from 'next/font/local';
import './globals.css';
import Header from './Components/Header';
import { UserContextProvider } from './Context/UserContext';
import { TimerProvider } from './Context/TimerContext';
import { Toaster } from 'sonner';
import { Outfit } from 'next/font/google';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-outfit',
});

// ✅ Use Next.js Best Practice for Metadata
export const metadata = {
  title: 'Solid Run Express - Fast & Secure Shipping',
  description:
    'Welcome to Solid Run Express - Find Services for shipping your packages, pets, shipment tracking, shipping rates, and tools to support shippers and small business.',
  keywords: ['shipping', 'logistics', 'courier', 'Solid Run Express', 'freight', 'United States track package'],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Solid Run Express',
    description:
      'Welcome to Solid Run Express - Find Services for shipping your packages, pets, and secure global tracking.',
    url: 'https://solidrunexpress.com',
    siteName: 'Solid Run Express',
    images: [
      {
        url: 'https://solidrunexpress.com/logo-main.png',
        width: 1200,
        height: 630,
        alt: 'Solid Run Express Logo',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Solid Run Express',
    description: 'Fast, secure shipping & tracking worldwide.',
    images: ['https://solidrunexpress.com/logo-main.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo-main.png" sizes="32x32" />
        <link rel="icon" href="/logo-main.png" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/logo-main.png" />
        {/* ✅ Organization Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Solid Run Express',
              url: 'https://solidrunexpress.com',
              logo: 'https://solidrunexpress.com/logo-main.png',
              sameAs: [
                'https://wwww.facebook.com/share/1E2yHUswVX/?mibextid=wwXIfr',
              ],
            }),
          }}
        />

        {/* ✅ WebSite Schema Markup (For Search Box & Sitelinks) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Solid Run Express',
              url: 'https://solidrunexpress.com',
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://solidrunexpress.com/search?q={search_term_string}',
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
        <meta
          name="google-site-verification"
          content="gLwR-ISOyVSDF9CIr6UA4OL3gWeao6kJZwPuwR2Fyqk"
        />
      </head>
      <body
        className={`${outfit.className} antialiased bg-dark min-h-screen flex flex-col relative text-zinc-900 font-medium`}
      >
        <TimerProvider>
          <UserContextProvider>
            <Header />
            <div>
              <main>{children}</main>
            </div>
          </UserContextProvider>
        </TimerProvider>
        <Toaster
          richColors
          position="top-right"
          toastOptions={{ duration: 4000 }}
        />
      </body>
    </html>
  );
}
