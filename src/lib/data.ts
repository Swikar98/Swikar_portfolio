// Timeline data
export interface TimelineItem {
  date: string;
  title: string;
  description: string;
  imageUrl: string;
}

export const educationalTimelineData: TimelineItem[] = [
  {
    date: '2019-05-01',
    title: '+2 (Higher Secondary)',
    description: 'Completed Higher Secondary education at Durga Model School.',
    imageUrl: '/swikar.jpg',
  },
  {
    date: '2023-01-01',
    title: 'Bachelor of Computer Applications (BCA)',
    description: 'Completed BCA at Danfe College (2019-2023).',
    imageUrl: '/swikar.jpg',
  },
  {
    date: '2024-04-01',
    title: 'Data Researcher at Merojob',
    description: 'Designed and implemented custom scrapers for data collection and analysis. Automated data collection processes and presented key insights to stakeholders.',
    imageUrl: '/swikar.jpg',
  },
  {
    date: '2024-07-01',
    title: 'Frontend Developer Trainee at Merojob',
    description: 'Developed web applications using Vue.js and Nuxt.js. Built the Merojob browser extension and optimized custom web scrapers.',
    imageUrl: '/swikar.jpg',
  },
  {
    date: '2025-06-01',
    title: 'Chief Technology Officer at Job Matchy Nepal',
    description: 'Leading technical direction and full-stack development. Making decisions on technology stack, architecture, and development priorities.',
    imageUrl: '/swikar.jpg',
  },
];

// Stack data
export interface StackItem {
  name: string;
  icon: string;
  details: string;
  url: string;
}

export const stackItems: StackItem[] = [
  {
    name: 'Vue.js',
    icon: '💚',
    details: 'Vue.js is a progressive JavaScript framework for building user interfaces. It features an approachable core library that focuses on the view layer only, with an ecosystem supporting large-scale applications.',
    url: 'https://vuejs.org/',
  },
  {
    name: 'Nuxt.js',
    icon: '🌐',
    details: 'Nuxt.js is a powerful framework built on Vue.js, providing server-side rendering, static site generation, and a modular architecture.',
    url: 'https://nuxt.com/',
  },
  {
    name: 'Next.js',
    icon: '⚡',
    details: 'Next.js is a powerful framework for building server-side rendered and statically generated web applications.',
    url: 'https://nextjs.org/',
  },
  {
    name: 'Python',
    icon: '🐍',
    details: 'Python is a versatile, high-level programming language known for its readability and extensive library ecosystem.',
    url: 'https://www.python.org/',
  },
  {
    name: 'Django',
    icon: '🎸',
    details: 'Django is a high-level Python web framework that encourages rapid development and clean, pragmatic design.',
    url: 'https://www.djangoproject.com/',
  },
  {
    name: 'PostgreSQL',
    icon: '🐘',
    details: 'PostgreSQL is a powerful, open-source relational database system known for its reliability and performance.',
    url: 'https://www.postgresql.org/',
  },
  {
    name: 'MySQL',
    icon: '🐬',
    details: 'MySQL is one of the most popular open-source relational database management systems.',
    url: 'https://www.mysql.com/',
  },
  {
    name: 'JavaScript',
    icon: '🟨',
    details: 'JavaScript is a versatile programming language that powers both frontend and backend development.',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  },
  {
    name: 'Tailwind CSS',
    icon: '🌪️',
    details: 'Tailwind CSS is a utility-first CSS framework that enables rapid UI development.',
    url: 'https://tailwindcss.com/',
  },
  {
    name: 'Vuetify',
    icon: '🎨',
    details: 'Vuetify is a Vue.js component framework based on Material Design.',
    url: 'https://vuetifyjs.com/',
  },
  {
    name: 'Git',
    icon: '📦',
    details: 'Git is a distributed version control system for tracking changes in source code.',
    url: 'https://git-scm.com/',
  },
  {
    name: 'REST APIs',
    icon: '🔗',
    details: 'RESTful APIs follow architectural principles for building scalable web services.',
    url: 'https://restfulapi.net/',
  },
];

// Hero section data
export interface SocialMediaLink {
  name: string;
  url: string;
}

export const socialMediaLinks: SocialMediaLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/swikar',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/swikar-singh-a986a3214/',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/yourprofile',
  },
  {
    name: 'Upwork',
    url: 'https://www.upwork.com/freelancers/~01956ed2261f8cceaa',
  },
];

export const profileData = {
  title: 'More Information',
  fullText: 'Hello, it\'s me, Swikar! I am the Chief Technology Officer at Job Matchy Nepal and a full-stack developer skilled in Vue.js, Nuxt.js, Next.js, Python, Django, PostgreSQL and MySQL. Self-taught with a BCA degree, I have hands-on experience building responsive web applications, browser extensions and data scrapers.',
  contactInfo: 'You can reach me at: swikarsingh123@gmail.com | 9815266383',
};

// Navigation data
export interface NavItem {
  name: string;
  href: string;
}

export const navItems: NavItem[] = [
  { name: 'Work', href: '#work' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];
