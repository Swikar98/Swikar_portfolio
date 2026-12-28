import Link from 'next/link';
import { socialMediaLinks } from '@/lib/data';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      {/* Noise Overlay */}
      <div className="noise"></div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-[#050505]/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black tracking-tighter font-display">
            SWIKAR<span className="text-gradient">.</span>
          </Link>
          <div className="hidden md:flex items-center gap-10">
            <Link href="/#work" className="text-sm font-medium text-white/50 hover:text-white transition-colors">
              Work
            </Link>
            <Link href="/#about" className="text-sm font-medium text-white/50 hover:text-white transition-colors">
              About
            </Link>
            <Link href="/#skills" className="text-sm font-medium text-white/50 hover:text-white transition-colors">
              Skills
            </Link>
          </div>
        </div>
      </nav>

      {/* Contact Section */}
      <section className="min-h-screen pt-32 pb-20 px-6 mesh-gradient relative flex items-center">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-cyan-400 text-sm font-bold uppercase tracking-widest">Get In Touch</span>
          <h1 className="text-5xl md:text-8xl font-black mt-4 mb-8 font-display">
            Let&apos;s Create
            <br />
            <span className="text-gradient">Together</span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto mb-12">
            Have a project in mind? I&apos;d love to hear about it. Let&apos;s build something amazing together.
          </p>

          <a
            href="mailto:swikarsingh123@gmail.com"
            className="btn-solid rounded-full text-lg px-12 py-5 inline-block mb-12"
          >
            <span>swikarsingh123@gmail.com</span>
          </a>

          {/* Social Links */}
          <div className="flex justify-center gap-8 mt-8">
            {socialMediaLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-cyan-400 font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-1/2 left-10 w-32 h-32 border border-cyan-500/20 rounded-full animate-float"></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 border border-white/10 rounded-full animate-float-delay"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-black font-display">SWIKAR<span className="text-gradient">.</span></span>
            <span className="text-white/30 text-sm">© 2025</span>
          </div>
          <Link href="/" className="text-white/40 hover:text-cyan-400 text-sm font-medium transition-colors">
            Back to Home
          </Link>
        </div>
      </footer>
    </div>
  );
}
