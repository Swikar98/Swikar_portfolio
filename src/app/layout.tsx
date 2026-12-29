import './globals.css';
import TransitionOverlay from '@/components/layout/TransitionOverlay';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://swikarsingh.com.np'),
  title: {
    default: 'Swikar Singh | Full-Stack Developer & Tech Speaker',
    template: '%s | Swikar Singh',
  },
  description: 'Full-Stack Developer at Carrar Bridge Nepal. Expert in Vue.js, Nuxt.js, Next.js, Python, Django, and PostgreSQL. Career mentor and tech speaker helping students start their professional journey. Based in Kathmandu, Nepal.',
  keywords: ['Swikar Singh', 'Full-Stack Developer', 'Vue.js', 'Nuxt.js', 'Next.js', 'Python', 'Django', 'PostgreSQL', 'React', 'Web Developer', 'Kathmandu', 'Nepal', 'Carrar Bridge Nepal', 'Job Matchy', 'Career Mentor', 'Tech Speaker', 'Caspian College', 'Student Mentorship'],
  authors: [{ name: 'Swikar Singh' }],
  creator: 'Swikar Singh',
  icons: {
    icon: [
      { url: '/logo.png', sizes: '32x32', type: 'image/png' },
      { url: '/logo.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/logo.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://swikarsingh.com.np',
    siteName: 'Swikar Singh Portfolio',
    title: 'Swikar Singh | Full-Stack Developer & Tech Speaker',
    description: 'Full-Stack Developer at Carrar Bridge Nepal. Building scalable web applications and mentoring students on career development. Expert in Vue.js, Next.js, Python, and Django.',
    images: [
      {
        url: '/swikar.jpg',
        width: 1200,
        height: 630,
        alt: 'Swikar Singh - Full-Stack Developer & Tech Speaker',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Swikar Singh | Full-Stack Developer & Tech Speaker',
    description: 'Full-Stack Developer at Carrar Bridge Nepal. Building web apps & mentoring students on career growth.',
    images: ['/swikar.jpg'],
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
        <link rel="preload" href="/logo.png" as="image" />
        <link rel="preload" href="/swikar.jpg" as="image" />

        {/* DNS prefetch */}
        <link rel="dns-prefetch" href="https://api.whatsapp.com" />

        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#050505" />
        <meta name="msapplication-TileColor" content="#050505" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <TransitionOverlay />
        {children}
      </body>
    </html>
  );
}
