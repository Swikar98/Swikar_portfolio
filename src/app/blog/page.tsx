import Link from 'next/link';

// Static blog posts data
const blogPosts = [
  {
    id: '1',
    slug: 'how-to-start-career-while-in-college',
    title: 'How to Start Your Career While Still in College',
    excerpt: 'A comprehensive guide for college students on building skills, networking, and landing your first job or freelance gig while balancing academics.',
    coverImage: '/Presentation.jpeg',
    tags: ['Career', 'Students', 'Freelancing', 'Tips'],
    createdAt: '2026-12-28',
    readTime: '8 min read',
    published: true,
  },
  {
    id: '2',
    slug: 'getting-started-with-vue-nuxt',
    title: 'Getting Started with Vue.js and Nuxt.js in 2026',
    excerpt: 'Learn how to build modern web applications with Vue.js and Nuxt.js. From setup to deployment, this guide covers everything you need to know.',
    tags: ['Vue.js', 'Nuxt.js', 'Tutorial', 'Web Development'],
    createdAt: '2026-12-20',
    readTime: '12 min read',
    published: true,
  },
  {
    id: '3',
    slug: 'django-rest-framework-best-practices',
    title: 'Django REST Framework Best Practices',
    excerpt: 'Build robust and scalable APIs with Django REST Framework. Learn about serializers, viewsets, authentication, and performance optimization.',
    tags: ['Django', 'Python', 'API', 'Backend'],
    createdAt: '2026-12-15',
    readTime: '10 min read',
    published: true,
  },
  {
    id: '4',
    slug: 'freelancing-in-nepal',
    title: 'A Complete Guide to Freelancing in Nepal',
    excerpt: 'Everything you need to know about starting your freelancing career in Nepal. From finding clients to handling payments and taxes.',
    tags: ['Freelancing', 'Nepal', 'Career', 'Remote Work'],
    createdAt: '2026-12-10',
    readTime: '15 min read',
    published: true,
  },
  {
    id: '5',
    slug: 'building-chrome-extensions',
    title: 'Building Chrome Extensions with Vue.js',
    excerpt: 'Step-by-step tutorial on creating browser extensions using Vue.js. Learn how I built the Merojob extension and tips for publishing.',
    tags: ['Chrome Extension', 'Vue.js', 'JavaScript', 'Tutorial'],
    createdAt: '2026-12-05',
    readTime: '14 min read',
    published: true,
  },
];

export default function BlogPage() {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      <div className="noise"></div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-[#050505]/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black tracking-tighter font-display">
            SWIKAR<span className="text-gradient">.</span>
          </Link>
          <div className="hidden md:flex items-center gap-10">
            <Link href="/" className="text-sm font-medium text-white/50 hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/projects" className="text-sm font-medium text-white/50 hover:text-white transition-colors">
              Projects
            </Link>
            <Link href="/blog" className="text-sm font-medium text-cyan-400">
              Blog
            </Link>
            <Link href="/tools/cv-generator" className="text-sm font-medium text-white/50 hover:text-white transition-colors">
              Tools
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-32 pb-16 px-6 mesh-gradient">
        <div className="max-w-7xl mx-auto">
          <span className="text-cyan-400 text-sm font-bold uppercase tracking-widest">Articles & Insights</span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mt-4 mb-6 font-display">
            <span className="block">Blog</span>
            <span className="block text-gradient">Posts</span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl">
            Thoughts, tutorials, and insights about web development, career growth, and technology.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="px-6 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-6">
            {blogPosts.map((post, index) => (
              <article key={post.id} className="group bento-card p-6 sm:p-8">
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                  {/* Post Image */}
                  {post.coverImage && (
                    <div className="lg:w-1/3">
                      <div className="aspect-video rounded-xl overflow-hidden bg-[#111]">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  )}

                  {/* Post Content */}
                  <div className={post.coverImage ? 'lg:w-2/3' : 'w-full'}>
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-4xl font-black number-outline font-display">{String(index + 1).padStart(2, '0')}</span>
                      <span className="text-white/40 text-sm">{formatDate(post.createdAt)}</span>
                      <span className="text-white/40 text-sm">•</span>
                      <span className="text-white/40 text-sm">{post.readTime}</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl md:text-3xl font-black mb-4 group-hover:text-cyan-400 transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-white/50 mb-6 line-clamp-2">{post.excerpt}</p>

                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {post.tags.map((tag, i) => (
                          <span key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/60">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-bold">
                        Published
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-cyan-400 font-bold text-sm hover:underline flex items-center gap-2"
                      >
                        Read Article
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Promo */}
      <section className="py-20 px-6 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-cyan-400 text-sm font-bold uppercase tracking-widest">Free Tools</span>
          <h2 className="text-3xl md:text-4xl font-black mt-4 mb-6 font-display">
            Check Out My <span className="text-gradient">Free Tools</span>
          </h2>
          <p className="text-white/50 mb-8">
            Useful tools I&apos;ve built to help developers and professionals.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/tools/cv-generator"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 text-black font-bold text-sm hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all"
            >
              CV Generator
            </Link>
            <Link
              href="/tools/np-domain-generator"
              className="px-6 py-3 rounded-xl border-2 border-cyan-500 text-cyan-400 font-bold text-sm hover:bg-cyan-500/10 transition-all"
            >
              NP Domain Cover Letter
            </Link>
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
            <a href="https://github.com/swikar" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-cyan-400 text-sm font-medium transition-colors">GitHub</a>
            <a href="https://www.linkedin.com/in/swikar-singh-a986a3214/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-cyan-400 text-sm font-medium transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
