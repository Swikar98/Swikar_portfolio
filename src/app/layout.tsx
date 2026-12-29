import './globals.css';
import TransitionOverlay from '@/components/layout/TransitionOverlay';
import Providers from '@/providers';
import { metadata as siteMetadata, siteConfig } from '@/lib/siteConfig';

export const metadata = siteMetadata;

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
