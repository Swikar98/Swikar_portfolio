import './globals.css';
import TransitionOverlay from '@/components/layout/TransitionOverlay';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://swikarsingh.com.np'),
  title: {
    default: 'Swikar Singh | CTO & Full-Stack Developer',
    template: '%s | Swikar Singh',
  },
  description: 'Chief Technology Officer at Job Matchy Nepal. Full-stack developer skilled in Vue.js, Nuxt.js, Next.js, Python, Django, and PostgreSQL. Building scalable web applications in Kathmandu, Nepal.',
  keywords: ['Swikar Singh', 'CTO', 'Full-Stack Developer', 'Vue.js', 'Nuxt.js', 'Next.js', 'Python', 'Django', 'PostgreSQL', 'Web Developer', 'Kathmandu', 'Nepal', 'Job Matchy Nepal'],
  authors: [{ name: 'Swikar Singh' }],
  creator: 'Swikar Singh',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://swikarsingh.com.np',
    siteName: 'Swikar Singh Portfolio',
    title: 'Swikar Singh | CTO & Full-Stack Developer',
    description: 'Chief Technology Officer at Job Matchy Nepal. Full-stack developer building scalable web applications with Vue.js, Next.js, Python, and Django.',
    images: [
      {
        url: '/swikar.jpg',
        width: 1200,
        height: 630,
        alt: 'Swikar Singh - CTO & Full-Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Swikar Singh | CTO & Full-Stack Developer',
    description: 'Chief Technology Officer at Job Matchy Nepal. Building scalable web applications.',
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
      <body className="antialiased" suppressHydrationWarning>
        <TransitionOverlay />
        {children}
      </body>
    </html>
  );
}
