'use client';

import { useState } from 'react';
import Link from 'next/link';
import { workExperiences, stackItems, socialMediaLinks, educationalTimelineData } from '@/lib/data';
import { FileDown, Printer, Download } from 'lucide-react';

interface Experience {
  company: string;
  position: string;
  duration: string;
  description: string;
}

interface Education {
  institution: string;
  degree: string;
  year: string;
}

interface CVData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  website: string;
  summary: string;
  skills: string;
  experiences: Experience[];
  education: Education[];
}

const templates = [
  { id: 'modern', name: 'Modern', color: '#06b6d4' },
  { id: 'classic', name: 'Classic', color: '#374151' },
  { id: 'creative', name: 'Creative', color: '#8b5cf6' },
  { id: 'minimal', name: 'Minimal', color: '#000000' },
];

// Swikar's profile data for auto-fill
const swikarProfile: CVData = {
  fullName: 'Swikar Singh',
  email: 'swikarsingh123@gmail.com',
  phone: '+977 9815266383',
  address: 'Kathmandu, Nepal',
  linkedin: 'linkedin.com/in/swikar-singh-a986a3214',
  website: 'swikar.com.np',
  summary: 'Full Stack Developer at Carrar Bridge Nepal, skilled in Vue.js, Nuxt.js, Next.js, Python, Django, PostgreSQL and MySQL. Self-taught with a BCA degree, I have hands-on experience building responsive web applications, browser extensions and data scrapers, including work at Merojob, Rojgari, Job Matchy Nepal/Japan, and Himaberry.',
  skills: stackItems.slice(0, 12).map(s => s.name).join(', '),
  experiences: workExperiences.slice(0, 6).map(exp => ({
    company: exp.company,
    position: exp.position,
    duration: exp.current ? `${exp.startDate} - Present` : `${exp.startDate} - ${exp.endDate}`,
    description: exp.description,
  })),
  education: [
    {
      institution: 'Danfe College',
      degree: 'Bachelor of Computer Applications (BCA)',
      year: '2019 - 2023',
    },
    {
      institution: 'Durga Model School',
      degree: 'Higher Secondary (+2)',
      year: '2017 - 2019',
    },
  ],
};

export default function CVGenerator() {
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [cvData, setCvData] = useState<CVData>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    website: '',
    summary: '',
    skills: '',
    experiences: [{ company: '', position: '', duration: '', description: '' }],
    education: [{ institution: '', degree: '', year: '' }],
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCvData({
      ...cvData,
      [e.target.name]: e.target.value,
    });
  };

  const handleExperienceChange = (index: number, field: keyof Experience, value: string) => {
    const newExperiences = [...cvData.experiences];
    newExperiences[index][field] = value;
    setCvData({ ...cvData, experiences: newExperiences });
  };

  const handleEducationChange = (index: number, field: keyof Education, value: string) => {
    const newEducation = [...cvData.education];
    newEducation[index][field] = value;
    setCvData({ ...cvData, education: newEducation });
  };

  const addExperience = () => {
    setCvData({
      ...cvData,
      experiences: [...cvData.experiences, { company: '', position: '', duration: '', description: '' }],
    });
  };

  const addEducation = () => {
    setCvData({
      ...cvData,
      education: [...cvData.education, { institution: '', degree: '', year: '' }],
    });
  };

  const removeExperience = (index: number) => {
    const newExperiences = cvData.experiences.filter((_, i) => i !== index);
    setCvData({ ...cvData, experiences: newExperiences });
  };

  const removeEducation = (index: number) => {
    const newEducation = cvData.education.filter((_, i) => i !== index);
    setCvData({ ...cvData, education: newEducation });
  };

  // Load Swikar's data from the website
  const loadSwikarData = () => {
    setCvData(swikarProfile);
  };

  // Clear all data
  const clearData = () => {
    setCvData({
      fullName: '',
      email: '',
      phone: '',
      address: '',
      linkedin: '',
      website: '',
      summary: '',
      skills: '',
      experiences: [{ company: '', position: '', duration: '', description: '' }],
      education: [{ institution: '', degree: '', year: '' }],
    });
  };

  const getTemplateStyles = () => {
    const template = templates.find(t => t.id === selectedTemplate);
    const color = template?.color || '#06b6d4';

    switch (selectedTemplate) {
      case 'modern':
        return {
          container: 'bg-white text-gray-800',
          header: `bg-gradient-to-r from-cyan-500 to-cyan-600 text-white p-8`,
          name: 'text-3xl font-bold',
          section: `border-l-4 border-cyan-500 pl-4 mb-6`,
          sectionTitle: 'text-cyan-600 font-bold text-lg uppercase tracking-wider mb-3',
        };
      case 'classic':
        return {
          container: 'bg-white text-gray-800',
          header: 'border-b-2 border-gray-800 pb-6 mb-6',
          name: 'text-3xl font-serif font-bold text-gray-800',
          section: 'mb-6',
          sectionTitle: 'text-gray-800 font-serif font-bold text-lg border-b border-gray-300 pb-1 mb-3',
        };
      case 'creative':
        return {
          container: 'bg-white text-gray-800',
          header: 'bg-gradient-to-br from-purple-500 to-pink-500 text-white p-8 rounded-b-3xl',
          name: 'text-3xl font-black',
          section: 'bg-purple-50 rounded-xl p-4 mb-4',
          sectionTitle: 'text-purple-600 font-bold text-lg mb-3',
        };
      case 'minimal':
        return {
          container: 'bg-white text-gray-800',
          header: 'pb-6 mb-6',
          name: 'text-4xl font-light tracking-tight text-gray-900',
          section: 'mb-6',
          sectionTitle: 'text-xs font-bold uppercase tracking-widest text-gray-400 mb-3',
        };
      default:
        return {
          container: 'bg-white text-gray-800',
          header: 'bg-cyan-500 text-white p-8',
          name: 'text-3xl font-bold',
          section: 'mb-6',
          sectionTitle: 'text-cyan-600 font-bold text-lg mb-3',
        };
    }
  };

  const styles = getTemplateStyles();

  const printCV = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      {/* Noise Overlay */}
      <div className="noise print:hidden"></div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-[#050505]/80 border-b border-white/5 print:hidden">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <img src="/logo.png" alt="Swikar" className="h-10 w-auto" />
          </Link>
          <div className="hidden md:flex items-center gap-10">
            <Link href="/" className="text-sm font-medium text-white/50 hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/tools/np-domain-generator" className="text-sm font-medium text-white/50 hover:text-white transition-colors">
              NP Domain
            </Link>
            <Link href="/contact" className="text-sm font-medium text-white/50 hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className="pt-32 pb-20 px-6 mesh-gradient min-h-screen print:pt-0 print:pb-0 print:px-0 print:bg-white">
        <div className="max-w-7xl mx-auto print:max-w-none">
          {/* Header */}
          <div className="text-center mb-8 print:hidden">
            <span className="text-cyan-400 text-sm font-bold uppercase tracking-widest">Free Tool</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 mb-4 font-display">
              CV / Resume
              <span className="text-gradient"> Generator</span>
            </h1>
            <p className="text-white/50 max-w-2xl mx-auto">
              Create a professional CV with multiple templates. Fill in your details and download or print.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap justify-center gap-4 mb-8 print:hidden">
            <button
              onClick={loadSwikarData}
              className="px-6 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-500 to-cyan-500 text-black hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Load Swikar&apos;s Data
            </button>
            <button
              onClick={clearData}
              className="px-6 py-3 rounded-xl font-bold text-sm bg-white/10 text-white/70 hover:bg-white/20 transition-all"
            >
              Clear All
            </button>
          </div>

          {/* Template Selector */}
          <div className="flex flex-wrap justify-center gap-4 mb-8 print:hidden">
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                  selectedTemplate === template.id
                    ? 'bg-cyan-500 text-black'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                {template.name}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 print:block">
            {/* Form */}
            <div className="bento-card p-6 sm:p-8 space-y-6 print:hidden">
              <h2 className="text-xl font-bold">Your Information</h2>

              {/* Personal Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-white/60 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={cvData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={cvData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={cvData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all"
                    placeholder="+977 9800000000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={cvData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all"
                    placeholder="Kathmandu, Nepal"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">LinkedIn (optional)</label>
                  <input
                    type="text"
                    name="linkedin"
                    value={cvData.linkedin}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all"
                    placeholder="linkedin.com/in/johndoe"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-white/60 mb-2">Website (optional)</label>
                  <input
                    type="text"
                    name="website"
                    value={cvData.website}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all"
                    placeholder="yourwebsite.com"
                  />
                </div>
              </div>

              {/* Summary */}
              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">Professional Summary</label>
                <textarea
                  name="summary"
                  value={cvData.summary}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all resize-none"
                  placeholder="Brief summary of your professional background..."
                />
              </div>

              {/* Skills */}
              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">Skills (comma separated)</label>
                <input
                  type="text"
                  name="skills"
                  value={cvData.skills}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all"
                  placeholder="JavaScript, React, Node.js, Python"
                />
              </div>

              {/* Experience */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium text-white/60">Work Experience</label>
                  <button
                    onClick={addExperience}
                    className="text-cyan-400 text-sm hover:underline"
                  >
                    + Add More
                  </button>
                </div>
                {cvData.experiences.map((exp, index) => (
                  <div key={index} className="bg-white/5 rounded-xl p-4 mb-3 relative">
                    {cvData.experiences.length > 1 && (
                      <button
                        onClick={() => removeExperience(index)}
                        className="absolute top-2 right-2 text-red-400 text-xs"
                      >
                        Remove
                      </button>
                    )}
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                        className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-white/30 focus:outline-none focus:border-cyan-500"
                        placeholder="Company"
                      />
                      <input
                        type="text"
                        value={exp.position}
                        onChange={(e) => handleExperienceChange(index, 'position', e.target.value)}
                        className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-white/30 focus:outline-none focus:border-cyan-500"
                        placeholder="Position"
                      />
                      <input
                        type="text"
                        value={exp.duration}
                        onChange={(e) => handleExperienceChange(index, 'duration', e.target.value)}
                        className="col-span-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-white/30 focus:outline-none focus:border-cyan-500"
                        placeholder="Duration (e.g., 2022 - Present)"
                      />
                      <textarea
                        value={exp.description}
                        onChange={(e) => handleExperienceChange(index, 'description', e.target.value)}
                        className="col-span-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-white/30 focus:outline-none focus:border-cyan-500 resize-none"
                        rows={2}
                        placeholder="Job description..."
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium text-white/60">Education</label>
                  <button
                    onClick={addEducation}
                    className="text-cyan-400 text-sm hover:underline"
                  >
                    + Add More
                  </button>
                </div>
                {cvData.education.map((edu, index) => (
                  <div key={index} className="bg-white/5 rounded-xl p-4 mb-3 relative">
                    {cvData.education.length > 1 && (
                      <button
                        onClick={() => removeEducation(index)}
                        className="absolute top-2 right-2 text-red-400 text-xs"
                      >
                        Remove
                      </button>
                    )}
                    <div className="grid grid-cols-3 gap-3">
                      <input
                        type="text"
                        value={edu.institution}
                        onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
                        className="col-span-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-white/30 focus:outline-none focus:border-cyan-500"
                        placeholder="Institution"
                      />
                      <input
                        type="text"
                        value={edu.year}
                        onChange={(e) => handleEducationChange(index, 'year', e.target.value)}
                        className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-white/30 focus:outline-none focus:border-cyan-500"
                        placeholder="Year"
                      />
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                        className="col-span-3 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-white/30 focus:outline-none focus:border-cyan-500"
                        placeholder="Degree / Certificate"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Print Button */}
              <button
                onClick={printCV}
                className="w-full py-4 px-6 rounded-xl font-bold text-sm uppercase tracking-wider bg-gradient-to-r from-cyan-400 to-cyan-500 text-black hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2"
              >
                <Printer className="w-5 h-5" />
                Print / Download PDF
              </button>
            </div>

            {/* CV Preview */}
            <div className="bento-card p-4 print:p-0 print:border-0 print:bg-transparent">
              <div className="flex items-center justify-between mb-4 print:hidden">
                <h2 className="text-xl font-bold">Preview</h2>
                <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-bold">
                  {templates.find(t => t.id === selectedTemplate)?.name}
                </span>
              </div>

              {/* CV Document */}
              <div className={`${styles.container} rounded-xl overflow-hidden shadow-2xl print:shadow-none print:rounded-none`} id="cv-preview">
                {/* Header */}
                <div className={styles.header}>
                  <h1 className={styles.name}>{cvData.fullName || 'Your Name'}</h1>
                  <div className="flex flex-wrap gap-4 mt-3 text-sm opacity-90">
                    {cvData.email && <span>{cvData.email}</span>}
                    {cvData.phone && <span>{cvData.phone}</span>}
                    {cvData.address && <span>{cvData.address}</span>}
                  </div>
                  <div className="flex flex-wrap gap-4 mt-2 text-sm opacity-80">
                    {cvData.linkedin && <span>{cvData.linkedin}</span>}
                    {cvData.website && <span>{cvData.website}</span>}
                  </div>
                </div>

                <div className="p-6 print:p-8">
                  {/* Summary */}
                  {cvData.summary && (
                    <div className={styles.section}>
                      <h2 className={styles.sectionTitle}>Professional Summary</h2>
                      <p className="text-sm text-gray-600 leading-relaxed">{cvData.summary}</p>
                    </div>
                  )}

                  {/* Skills */}
                  {cvData.skills && (
                    <div className={styles.section}>
                      <h2 className={styles.sectionTitle}>Skills</h2>
                      <div className="flex flex-wrap gap-2">
                        {cvData.skills.split(',').map((skill, i) => (
                          <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                            {skill.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Experience */}
                  {cvData.experiences.some(e => e.company) && (
                    <div className={styles.section}>
                      <h2 className={styles.sectionTitle}>Work Experience</h2>
                      {cvData.experiences.filter(e => e.company).map((exp, i) => (
                        <div key={i} className="mb-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-bold text-gray-800">{exp.position}</h3>
                              <p className="text-sm text-gray-600">{exp.company}</p>
                            </div>
                            <span className="text-xs text-gray-500">{exp.duration}</span>
                          </div>
                          {exp.description && (
                            <p className="text-sm text-gray-600 mt-2">{exp.description}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Education */}
                  {cvData.education.some(e => e.institution) && (
                    <div className={styles.section}>
                      <h2 className={styles.sectionTitle}>Education</h2>
                      {cvData.education.filter(e => e.institution).map((edu, i) => (
                        <div key={i} className="mb-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-bold text-gray-800">{edu.degree}</h3>
                              <p className="text-sm text-gray-600">{edu.institution}</p>
                            </div>
                            <span className="text-xs text-gray-500">{edu.year}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #cv-preview, #cv-preview * {
            visibility: visible;
          }
          #cv-preview {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-black font-display"><img src="/logo.png" alt="Swikar" className="h-10 w-auto" /></span>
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
