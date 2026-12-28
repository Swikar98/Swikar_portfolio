import Link from 'next/link';
import { stackItems, workExperiences, socialMediaLinks } from '@/lib/data';
import ContactForm from '@/components/ContactForm';

// Projects data with detailed descriptions
const projects = [
  {
    id: '0',
    title: 'Career Awareness Program at Caspian College',
    description: 'Conducted an interactive awareness session for college students on "How to Start a Job While in College". Engaged with students through Q&A sessions, shared real-world experiences, and provided guidance on building skills, networking, and freelancing opportunities. Interactive student discussions on balancing academics with professional growth.',
    image: '/Presentation.jpeg',
    technologies: ['Public Speaking', 'Student Interactions', 'Career Guidance', 'Mentorship'],
    category: 'Community',
    featured: true,
    date: 'December 28, 2026',
  },
  {
    id: '1',
    title: 'Job Matchy Platform',
    description: 'A comprehensive job matching platform connecting job seekers with employers across Nepal and Japan. Built a full-stack solution featuring real-time job recommendations, advanced search filters, employer dashboards, applicant tracking system, and multilingual support.',
    image: '/swikar.jpg',
    technologies: ['Vue.js', 'Nuxt.js', 'Django', 'PostgreSQL'],
    category: 'Web Application',
    featured: true,
    liveUrl: 'https://jobmatchy.com',
  },
  {
    id: '2',
    title: 'Merojob Browser Extension',
    description: 'Developed a Chrome browser extension to enhance user experience on Nepal\'s leading job portal. Features include one-click job applications, saved job alerts, quick profile access, and notification system for new matching positions.',
    technologies: ['JavaScript', 'Chrome API', 'Vue.js'],
    category: 'Browser Extension',
    featured: true,
  },
  {
    id: '3',
    title: 'Data Scraping System',
    description: 'Designed and implemented a robust automated web scraping system for collecting and analyzing job market data across multiple platforms. Built custom scrapers using Python and Scrapy framework.',
    technologies: ['Python', 'Scrapy', 'PostgreSQL'],
    category: 'Data Engineering',
    featured: false,
  },
  {
    id: '4',
    title: 'Energy Management Dashboard',
    description: 'Built a comprehensive dashboard for monitoring and managing soil energy systems at Himaberry. Features include real-time sensor data visualization and energy consumption analytics.',
    technologies: ['Vue.js', 'Django', 'Chart.js'],
    category: 'Web Application',
    featured: false,
  },
];

const skills = stackItems.slice(0, 8).map((item, index) => ({
  id: String(index + 1),
  name: item.name,
  icon: item.icon,
  level: 85 + Math.floor(Math.random() * 15),
}));

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      {/* Noise Overlay */}
      <div className="noise"></div>

      {/* Animated Orbs - Hidden on mobile */}
      <div className="hidden lg:block orb w-[500px] h-[500px] bg-cyan-500/20 fixed top-[-200px] left-[-200px] pointer-events-none"></div>
      <div className="hidden lg:block orb w-[400px] h-[400px] bg-cyan-400/15 fixed bottom-[20%] right-[-150px] pointer-events-none"></div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-[#050505]/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black tracking-tighter font-display">
            SWIKAR<span className="text-gradient">.</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#work" className="text-sm font-medium text-white/50 hover:text-white transition-colors relative group">
              Work
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-cyan-500 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#about" className="text-sm font-medium text-white/50 hover:text-white transition-colors relative group">
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-cyan-500 group-hover:w-full transition-all duration-300"></span>
            </a>
            <Link href="/blog" className="text-sm font-medium text-white/50 hover:text-white transition-colors relative group">
              Blog
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-cyan-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <div className="relative group">
              <button className="text-sm font-medium text-white/50 hover:text-white transition-colors flex items-center gap-1">
                Tools
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 py-2 bg-[#111] border border-white/10 rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link href="/tools/cv-generator" className="block px-4 py-2 text-sm text-white/70 hover:text-cyan-400 hover:bg-white/5 transition-colors">
                  CV Generator
                </Link>
                <Link href="/tools/np-domain-generator" className="block px-4 py-2 text-sm text-white/70 hover:text-cyan-400 hover:bg-white/5 transition-colors">
                  NP Domain Letter
                </Link>
              </div>
            </div>
            <a href="#contact" className="btn-creative text-xs py-3 px-6">
              Let&apos;s Talk
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section - Bento Style */}
      <section className="min-h-screen pt-32 pb-20 px-6 mesh-gradient relative">
        <div className="max-w-7xl mx-auto">
          {/* Main Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-12 gap-4 md:gap-6">

            {/* Main Hero Card */}
            <div className="col-span-1 sm:col-span-3 lg:col-span-7 bento-card p-6 sm:p-8 md:p-12 relative overflow-hidden">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-8">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                  <span className="text-cyan-400 text-sm font-medium">Available for work</span>
                </div>

                <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 font-display">
                  <span className="block">FULL-STACK</span>
                  <span className="block text-gradient">DEVELOPER</span>
                </h1>

                <p className="text-lg text-white/50 max-w-md mb-10 leading-relaxed">
                  Building scalable web applications with Vue.js, Next.js, Python, and Django. Currently at Carrar Bridge Nepal.
                </p>

                <div className="flex flex-wrap gap-4">
                  <a href="#work" className="btn-solid rounded-full">
                    <span>View Projects</span>
                  </a>
                  <a href="#contact" className="btn-creative rounded-full">
                    Contact Me
                  </a>
                </div>

                {/* Social Links */}
                <div className="flex gap-6 mt-10">
                  {socialMediaLinks.slice(0, 4).map((link) => (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/40 hover:text-cyan-400 text-sm font-medium transition-colors"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-8 right-8 w-20 h-20 border border-white/5 rounded-full"></div>
              <div className="absolute bottom-8 right-20 w-32 h-32 border border-cyan-500/10 rounded-full"></div>
            </div>

            {/* Profile Image Card */}
            <div className="col-span-1 sm:col-span-3 lg:col-span-5 bento-card p-4 sm:p-6 relative group">
              <div className="relative h-full min-h-[300px] sm:min-h-[400px] lg:min-h-0 rounded-2xl overflow-hidden">
                <img
                  src="/swikar.jpg"
                  alt="Swikar Singh"
                  className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-cyan-400 font-bold text-sm uppercase tracking-wider mb-1">Swikar Singh</p>
                  <p className="text-white/60 text-sm">Kathmandu, Nepal</p>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="col-span-1 sm:col-span-1 lg:col-span-4 bento-card p-6 md:p-8 flex flex-col justify-center text-center lg:text-left">
              <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gradient font-display">2+</span>
              <span className="text-white/40 text-xs sm:text-sm uppercase tracking-wider mt-2">Years Experience</span>
            </div>

            <div className="col-span-1 sm:col-span-1 lg:col-span-4 bento-card p-6 md:p-8 flex flex-col justify-center text-center lg:text-left">
              <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gradient font-display">10+</span>
              <span className="text-white/40 text-xs sm:text-sm uppercase tracking-wider mt-2">Projects Completed</span>
            </div>

            <div className="col-span-1 sm:col-span-1 lg:col-span-4 bento-card p-6 md:p-8 flex flex-col justify-center text-center lg:text-left">
              <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gradient font-display">5+</span>
              <span className="text-white/40 text-xs sm:text-sm uppercase tracking-wider mt-2">Companies Worked</span>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="flex justify-center mt-16">
            <div className="scroll-indicator flex flex-col items-center gap-3 text-white/30">
              <span className="text-xs uppercase tracking-widest">Scroll</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M19 12l-7 7-7-7"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Marquee */}
      <div className="py-6 bg-[#0a0a0a] border-y border-white/5 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-white/20 font-bold text-lg uppercase tracking-widest mx-8 flex items-center gap-8">
              <span className="text-cyan-400">React 19</span> • Next.js 16 • <span className="text-cyan-400">Python</span> • Django 4.3 • <span className="text-cyan-400">Vue.js</span> • PostgreSQL • <span className="text-cyan-400">DRF</span>
            </span>
          ))}
        </div>
      </div>

      {/* Projects Section */}
      <section id="work" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
            <div>
              <span className="text-cyan-400 text-sm font-bold uppercase tracking-widest">Portfolio</span>
              <h2 className="text-5xl md:text-7xl font-black mt-4 font-display">
                Selected
                <br />
                <span className="text-gradient">Works</span>
              </h2>
            </div>
            <p className="text-white/40 max-w-md text-lg">
              A collection of projects that showcase my expertise in full-stack development.
            </p>
          </div>

          {/* Projects Bento Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`bento-card p-8 group ${index === 0 ? 'md:col-span-2' : ''}`}
              >
                <div className={`${index === 0 ? 'grid md:grid-cols-2 gap-8' : ''}`}>
                  {project.image && index === 0 && (
                    <div className="aspect-video rounded-xl overflow-hidden bg-[#111]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-5xl font-black number-outline font-display">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {project.featured && (
                        <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-bold uppercase">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black mb-4 group-hover:text-cyan-400 transition-colors font-display">
                      {project.title}
                    </h3>
                    <p className="text-white/50 leading-relaxed mb-6">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-6 pt-4 border-t border-white/5">
                      <span className="text-white/30 text-sm">{project.category}</span>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 text-sm font-bold hover:underline flex items-center gap-2"
                        >
                          View Live
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M7 17L17 7M17 7H7M17 7V17"/>
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 bg-[#0a0a0a] relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <span className="text-cyan-400 text-sm font-bold uppercase tracking-widest">About Me</span>
              <h2 className="text-5xl md:text-7xl font-black mt-4 mb-8 font-display">
                I Build
                <br />
                <span className="text-stroke">Digital</span>
                <br />
                <span className="text-gradient">Products</span>
              </h2>
              <p className="text-xl text-white/50 leading-relaxed mb-6">
                Full Stack Developer at Carrar Bridge Nepal, skilled in Vue.js, Nuxt.js, Next.js, Python, Django, PostgreSQL and MySQL.
              </p>
              <p className="text-white/30 leading-relaxed mb-10">
                Self-taught with a BCA degree, I have hands-on experience building responsive web applications, browser extensions and data scrapers, including work at Merojob, Rojgari, and Himaberry Soil Energy.
              </p>
              <a href="#contact" className="btn-solid rounded-full inline-block">
                <span>Get In Touch</span>
              </a>
            </div>

            {/* Experience Timeline */}
            <div className="space-y-6">
              <span className="text-cyan-400 text-sm font-bold uppercase tracking-widest">Experience</span>
              <div className="space-y-4 mt-6">
                {workExperiences.slice(0, 5).map((exp, index) => (
                  <div
                    key={exp.id}
                    className="bento-card p-6 group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-bold group-hover:text-cyan-400 transition-colors">
                          {exp.position}
                        </h3>
                        <p className="text-cyan-400/80 font-medium text-sm">{exp.company}</p>
                      </div>
                      {exp.current && (
                        <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-bold">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-white/30 text-sm">{exp.location}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 relative mesh-gradient">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-cyan-400 text-sm font-bold uppercase tracking-widest">Expertise</span>
            <h2 className="text-5xl md:text-7xl font-black mt-4 font-display">
              Tech <span className="text-gradient">Stack</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <div
                key={skill.id}
                className="bento-card p-6 group text-center"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="text-4xl mb-4 block">{skill.icon}</span>
                <h3 className="font-bold text-lg mb-3 group-hover:text-cyan-400 transition-colors">
                  {skill.name}
                </h3>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-full skill-bar"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <span className="text-white/30 text-sm mt-2 block">{skill.level}%</span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/stack" className="btn-creative rounded-full inline-block">
              View All Skills
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-50"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left Side - Info */}
            <div className="text-center lg:text-left">
              <span className="text-cyan-400 text-sm font-bold uppercase tracking-widest">Get In Touch</span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mt-4 mb-6 font-display">
                <span className="block">Let&apos;s Create</span>
                <span className="block text-gradient">Together</span>
              </h2>
              <p className="text-lg text-white/50 mb-8 leading-relaxed">
                Have a project in mind? I&apos;d love to hear about it. Fill out the form and let&apos;s build something amazing.
              </p>

              {/* Contact Info */}
              <div className="space-y-4 mb-8">
                <a href="mailto:swikarsingh123@gmail.com" className="flex items-center gap-4 p-4 bento-card group">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <span className="text-white/70 group-hover:text-cyan-400 transition-colors">swikarsingh123@gmail.com</span>
                </a>

                <a href="https://api.whatsapp.com/send/?phone=9779815266383&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bento-card group">
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <span className="text-white/70 group-hover:text-green-400 transition-colors">+977 9815266383</span>
                </a>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="bento-card p-6 sm:p-8">
              <h3 className="text-xl font-bold mb-6">Send a Message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-black font-display">SWIKAR<span className="text-gradient">.</span></span>
            <span className="text-white/30 text-sm">© 2025</span>
          </div>
          <div className="flex gap-8">
            {socialMediaLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-cyan-400 text-sm font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://api.whatsapp.com/send/?phone=9779815266383&text&type=phone_number&app_absent=0"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 hover:shadow-[0_0_20px_rgba(37,211,102,0.5)] transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="white"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
