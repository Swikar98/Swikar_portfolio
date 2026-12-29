'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-white/70 hover:text-white transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        )}
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-16 z-50 bg-[#050505]/98 backdrop-blur-xl">
          <div className="flex flex-col p-6 space-y-6">
            <a
              href="#work"
              onClick={() => setIsOpen(false)}
              className="text-2xl font-bold text-white/70 hover:text-cyan-400 transition-colors"
            >
              Work
            </a>
            <Link
              href="/projects"
              onClick={() => setIsOpen(false)}
              className="text-2xl font-bold text-white/70 hover:text-cyan-400 transition-colors"
            >
              Projects
            </Link>
            <a
              href="#about"
              onClick={() => setIsOpen(false)}
              className="text-2xl font-bold text-white/70 hover:text-cyan-400 transition-colors"
            >
              About
            </a>
            <a
              href="#skills"
              onClick={() => setIsOpen(false)}
              className="text-2xl font-bold text-white/70 hover:text-cyan-400 transition-colors"
            >
              Skills
            </a>
            <Link
              href="/blog"
              onClick={() => setIsOpen(false)}
              className="text-2xl font-bold text-white/70 hover:text-cyan-400 transition-colors"
            >
              Blog
            </Link>
            
            {/* Tools Section */}
            <div className="pt-4 border-t border-white/10">
              <p className="text-sm text-white/40 uppercase tracking-wider mb-4">Tools</p>
              <Link
                href="/tools/cv-generator"
                onClick={() => setIsOpen(false)}
                className="block text-lg text-white/70 hover:text-cyan-400 transition-colors mb-3"
              >
                CV Generator
              </Link>
              <Link
                href="/tools/np-domain-generator"
                onClick={() => setIsOpen(false)}
                className="block text-lg text-white/70 hover:text-cyan-400 transition-colors"
              >
                NP Domain Letter
              </Link>
            </div>

            {/* Contact Button */}
            <div className="pt-6">
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 text-black font-bold"
              >
                Let's Talk
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
