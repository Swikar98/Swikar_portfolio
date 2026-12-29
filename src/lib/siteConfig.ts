import type { Metadata } from 'next';

// API Configuration
export const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

export const siteConfig = {
  name: 'Swikar Singh',
  title: 'Swikar Singh | Full-Stack Developer & Tech Speaker',
  description: 'Full-Stack Developer at Carrar Bridge Nepal. Expert in Vue.js, Nuxt.js, Next.js, Python, Django, and PostgreSQL. Career mentor and tech speaker helping students start their professional journey. Based in Kathmandu, Nepal.',
  url: 'https://swikarsingh.com.np',
  ogImage: '/swikar.jpg',
  logo: '/logo.png',
  themeColor: '#050505',
  keywords: [
    'Swikar Singh',
    'Full-Stack Developer',
    'Vue.js',
    'Nuxt.js',
    'Next.js',
    'Python',
    'Django',
    'PostgreSQL',
    'React',
    'Web Developer',
    'Kathmandu',
    'Nepal',
    'Carrar Bridge Nepal',
    'Job Matchy',
    'Career Mentor',
    'Tech Speaker',
    'Caspian College',
    'Student Mentorship',
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: '%s | Swikar Singh',
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  icons: {
    icon: [
      { url: siteConfig.logo, sizes: '32x32', type: 'image/png' },
      { url: siteConfig.logo, sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: siteConfig.logo, sizes: '180x180', type: 'image/png' },
    ],
    shortcut: siteConfig.logo,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: 'Swikar Singh Portfolio',
    title: siteConfig.title,
    description: 'Full-Stack Developer at Carrar Bridge Nepal. Building scalable web applications and mentoring students on career development. Expert in Vue.js, Next.js, Python, and Django.',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'Swikar Singh - Full-Stack Developer & Tech Speaker',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: 'Full-Stack Developer at Carrar Bridge Nepal. Building web apps & mentoring students on career growth.',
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
