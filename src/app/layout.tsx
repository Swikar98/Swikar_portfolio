import './globals.css';
import type { Metadata } from 'next';
import TransitionOverlay from '@/components/layout/TransitionOverlay';
import Providers from '@/providers';
import { getPortfolioProfile } from '@/lib/db';
import { siteConfig } from '@/lib/siteConfig';

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getPortfolioProfile();
  const title = `${profile.fullName} | ${profile.title}`;
  const description = profile.cvSummary || profile.fullText;

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: title,
      template: `%s | ${profile.fullName}`,
    },
    description,
    authors: [{ name: profile.fullName }],
    creator: profile.fullName,
    icons: {
      icon: [
        { url: siteConfig.logo, sizes: '32x32', type: 'image/png' },
        { url: siteConfig.logo, sizes: '16x16', type: 'image/png' },
      ],
      apple: [{ url: siteConfig.logo, sizes: '180x180', type: 'image/png' }],
      shortcut: siteConfig.logo,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: siteConfig.url,
      siteName: `${profile.fullName} Portfolio`,
      title,
      description,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: `${profile.fullName} - ${profile.title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [siteConfig.ogImage],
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
  };
}

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect to external resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Preload critical assets */}
        <link rel="preload" href={siteConfig.logo} as="image" />
        <link rel="preload" href={siteConfig.ogImage} as="image" />

        {/* DNS prefetch */}
        <link rel="dns-prefetch" href="https://api.whatsapp.com" />

        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content={siteConfig.themeColor} />
        <meta name="msapplication-TileColor" content={siteConfig.themeColor} />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <Providers>
          <TransitionOverlay />
          {children}
        </Providers>
      </body>
    </html>
  );
}
