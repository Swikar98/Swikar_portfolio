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
    title: 'Frontend Developer at Merojob & Intern at Rojgari',
    description: 'Developed web applications using Vue.js and Nuxt.js at Merojob. Simultaneously interned at Rojgari building job portal applications.',
    imageUrl: '/swikar.jpg',
  },
  {
    date: '2024-10-01',
    title: 'Freelance at Himaberry & Soil Energy',
    description: 'Freelance full-stack development building web applications for Himaberry and energy management systems for Soil Energy.',
    imageUrl: '/swikar.jpg',
  },
  {
    date: '2025-01-01',
    title: 'Full Stack Developer at Job Matchy Nepal',
    description: 'Developing scalable web applications for job matching platform.',
    imageUrl: '/swikar.jpg',
  },
  {
    date: '2025-06-01',
    title: 'Full Stack Developer at Job Matchy Nepal',
    description: 'Developing scalable web applications for job matching platform. Working with Vue.js, Nuxt.js, Python, Django, and PostgreSQL.',
    imageUrl: '/swikar.jpg',
  },
  {
    date: '2025-09-01',
    title: 'Full Stack Developer at Job Matchy Japan',
    description: 'Building and scaling the Japan market platform. Full-stack development with international team collaboration.',
    imageUrl: '/swikar.jpg',
  },
  {
    date: '2025-12-01',
    title: 'Full Stack Developer at Carrar Bridge Nepal',
    description: 'Full-stack development building modern web applications with Vue.js, Python, Django, and PostgreSQL.',
    imageUrl: '/swikar.jpg',
  },
];

// Work Experience data
export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  technologies: string[];
}

export const workExperiences: WorkExperience[] = [
  {
    id: '1',
    company: 'Carrar Bridge Nepal',
    position: 'Full Stack Developer',
    location: 'Kathmandu, Nepal',
    startDate: '2025-12',
    current: true,
    description: 'Full-stack development building modern web applications.',
    technologies: ['Vue.js', 'Nuxt.js', 'Python', 'Django', 'PostgreSQL'],
  },
  {
    id: '2',
    company: 'Job Matchy Japan',
    position: 'Full Stack Developer',
    location: 'Remote',
    startDate: '2025-09',
    endDate: '2025-12',
    current: false,
    description: 'Built and scaled the Japan market platform with international team collaboration.',
    technologies: ['Vue.js', 'Nuxt.js', 'Python', 'Django', 'PostgreSQL'],
  },
  {
    id: '3',
    company: 'Job Matchy Nepal',
    position: 'Full Stack Developer',
    location: 'Kathmandu, Nepal',
    startDate: '2025-06',
    endDate: '2025-09',
    current: false,
    description: 'Developed scalable web applications for job matching platform.',
    technologies: ['Vue.js', 'Nuxt.js', 'Python', 'Django', 'PostgreSQL'],
  },
  {
    id: '4',
    company: 'Himaberry',
    position: 'Freelance Full Stack Developer',
    location: 'Remote',
    startDate: '2024-10',
    endDate: '2024-12',
    current: false,
    description: 'Freelance full-stack development building web applications and digital solutions.',
    technologies: ['Vue.js', 'Nuxt.js', 'Python', 'Django'],
  },
  {
    id: '5',
    company: 'Soil Energy',
    position: 'Freelance Full Stack Developer',
    location: 'Remote',
    startDate: '2024-10',
    endDate: '2024-12',
    current: false,
    description: 'Freelance development for energy management systems and web applications.',
    technologies: ['Vue.js', 'Python', 'Django', 'PostgreSQL'],
  },
  {
    id: '6',
    company: 'Merojob',
    position: 'Frontend Developer Trainee',
    location: 'Kathmandu, Nepal',
    startDate: '2024-07',
    endDate: '2024-12',
    current: false,
    description: 'Developed web applications using Vue.js and Nuxt.js. Built the Merojob browser extension.',
    technologies: ['Vue.js', 'Nuxt.js', 'JavaScript'],
  },
  {
    id: '7',
    company: 'Rojgari',
    position: 'Intern',
    location: 'Kathmandu, Nepal',
    startDate: '2024-07',
    endDate: '2024-12',
    current: false,
    description: 'Internship while working at Merojob. Built and maintained job portal applications.',
    technologies: ['Vue.js', 'Node.js', 'PostgreSQL'],
  },
  {
    id: '8',
    company: 'Merojob',
    position: 'Data Researcher',
    location: 'Kathmandu, Nepal',
    startDate: '2024-04',
    endDate: '2024-06',
    current: false,
    description: 'Designed and implemented custom scrapers for data collection and analysis.',
    technologies: ['Python', 'Web Scraping', 'Data Analysis'],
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
    name: 'React 19',
    icon: '⚛️',
    details: 'React 19 is the latest version of the popular JavaScript library for building user interfaces with new features like Server Components and improved performance.',
    url: 'https://react.dev/',
  },
  {
    name: 'React 18',
    icon: '⚛️',
    details: 'React 18 introduced concurrent rendering, automatic batching, and new hooks like useTransition and useDeferredValue.',
    url: 'https://react.dev/',
  },
  {
    name: 'Next.js 16',
    icon: '⚡',
    details: 'Next.js 16 is the latest version with App Router, Server Components, and improved performance for building modern web applications.',
    url: 'https://nextjs.org/',
  },
  {
    name: 'Python 3',
    icon: '🐍',
    details: 'Python 3 is a versatile, high-level programming language known for its readability, extensive library ecosystem, and use in web development, data science, and automation.',
    url: 'https://www.python.org/',
  },
  {
    name: 'Django 4.3',
    icon: '🎸',
    details: 'Django 4.3 is a high-level Python web framework with async views, improved ORM, and modern features for rapid development.',
    url: 'https://www.djangoproject.com/',
  },
  {
    name: 'Django REST Framework',
    icon: '🔧',
    details: 'DRF is a powerful toolkit for building Web APIs in Django with serialization, authentication, and viewsets.',
    url: 'https://www.django-rest-framework.org/',
  },
  {
    name: 'Vue.js',
    icon: '💚',
    details: 'Vue.js is a progressive JavaScript framework for building user interfaces with reactive data binding and component-based architecture.',
    url: 'https://vuejs.org/',
  },
  {
    name: 'Nuxt.js',
    icon: '🌐',
    details: 'Nuxt.js is a powerful framework built on Vue.js, providing server-side rendering, static site generation, and a modular architecture.',
    url: 'https://nuxt.com/',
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
    name: 'TypeScript',
    icon: '🔷',
    details: 'TypeScript is a strongly typed superset of JavaScript that compiles to plain JavaScript, improving code quality and developer experience.',
    url: 'https://www.typescriptlang.org/',
  },
  {
    name: 'Tailwind CSS',
    icon: '🌪️',
    details: 'Tailwind CSS is a utility-first CSS framework that enables rapid UI development.',
    url: 'https://tailwindcss.com/',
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
  {
    name: 'shadcn/ui',
    icon: '🎨',
    details: 'A collection of beautifully designed, accessible, and customizable React components built with Radix UI and Tailwind CSS.',
    url: 'https://ui.shadcn.com/',
  },
  {
    name: 'React Hook Form',
    icon: '📝',
    details: 'Performant, flexible and extensible forms with easy-to-use validation for React applications.',
    url: 'https://react-hook-form.com/',
  },
  {
    name: 'Redux',
    icon: '🔄',
    details: 'A predictable state container for JavaScript apps, commonly used with React for managing complex application state.',
    url: 'https://redux.js.org/',
  },
  {
    name: 'Zustand',
    icon: '🐻',
    details: 'A small, fast and scalable state management solution for React with a simple API and minimal boilerplate.',
    url: 'https://zustand-demo.pmnd.rs/',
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
