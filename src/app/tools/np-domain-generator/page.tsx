'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Download, Copy, CheckCircle, XCircle, ExternalLink, Loader2 } from 'lucide-react';

export default function NPDomainGenerator() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<{
    domain: string;
    available: boolean | null;
    checked: boolean;
    suggestions: string[];
  } | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const [formData, setFormData] = useState({
    purpose: 'Personal',
    organization: '',
    registrationNo: '',
    panNo: '',
    position: '',
    domainName: '',
    fullName: '',
    address: '',
    primaryNS: 'ns1.nestnepal.com',
    secondaryNS: 'ns2.nestnepal.com',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Domain search functionality
  const searchDomain = async () => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);

    // Clean and format the domain name
    let domain = searchQuery.toLowerCase().trim();

    // Remove https:// or http:// if present
    domain = domain.replace(/^https?:\/\//, '');

    // Remove www. if present
    domain = domain.replace(/^www\./, '');

    // Check if it already has .np extension
    const hasNpExtension = /\.(com|org|edu|gov|net|mil|info|name)\.np$/.test(domain) || domain.endsWith('.np');

    // If no .np extension, add .com.np by default
    if (!hasNpExtension) {
      domain = `${domain}.com.np`;
    }

    // Simulate checking (in reality, you'd need to check with the registrar)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Generate suggestions
    const baseName = domain.replace(/\.(com|org|edu|gov|net)\.np$/, '').replace('.np', '');
    const suggestions = [
      `${baseName}.com.np`,
      `${baseName}.org.np`,
      `${baseName}.edu.np`,
      `${baseName}-nepal.com.np`,
      `my${baseName}.com.np`,
    ];

    setSearchResult({
      domain,
      available: null, // null means we can't determine automatically
      checked: true,
      suggestions,
    });

    // Auto-fill the domain name in the form
    setFormData(prev => ({ ...prev, domainName: `https://${domain}` }));

    setIsSearching(false);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      searchDomain();
    }
  };

  const useSuggestion = (suggestion: string) => {
    setSearchQuery(suggestion);
    setFormData(prev => ({ ...prev, domainName: `https://${suggestion}` }));
    setSearchResult(prev => prev ? { ...prev, domain: suggestion } : null);
  };

  const currentDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const generateCoverLetter = () => {
    const isPersonal = formData.purpose === 'Personal';
    const isCompany = formData.purpose === 'Company';

    const purposeText = isPersonal
      ? 'my personal online presence, including my personal website, portfolio, and other activities related to my professional identity'
      : isCompany
        ? `official business purposes of ${formData.organization || '[Company Name]'}, including our corporate website, email services, and other business-related online activities`
        : `official purposes of ${formData.organization || '[Organization Name]'}, including our organizational website, communication, and other related activities`;

    const verificationText = isPersonal
      ? 'I have provided the required personal information and attached a scanned copy of my valid citizenship certificate for verification. The information provided in my application and supporting documents is accurate and corresponds to my identity.'
      : isCompany
        ? `I have provided the required company information and attached scanned copies of valid registration documents (Company Registration Certificate${formData.panNo ? ', PAN/VAT Certificate' : ''}) for verification. The information provided in our application and supporting documents is accurate and corresponds to our company.`
        : 'I have provided the required organizational information and attached scanned copies of valid registration documents for verification. The information provided in our application and supporting documents is accurate and corresponds to our organization.';

    const companyDetails = !isPersonal && formData.organization ? `
Company/Organization: ${formData.organization}${formData.registrationNo ? `\nRegistration No: ${formData.registrationNo}` : ''}${formData.panNo ? `\nPAN/VAT No: ${formData.panNo}` : ''}` : '';

    const signatoryInfo = !isPersonal && formData.position
      ? `${formData.fullName || '[Your Name]'}\n${formData.position}\n${formData.organization || '[Company Name]'}`
      : formData.fullName || '[Your Name]';

    return `Date: ${currentDate}

To,
The Hostmaster,
Mercantile Communication Pvt. Ltd.
Durbar Marg, Kathmandu, Nepal

Subject: Request for .NP Domain Registration

Dear Sir/Madam,

I am writing to request the registration of the ${formData.domainName || 'https://example.com.np'} domain under ${isPersonal ? 'my name' : 'our ' + (isCompany ? 'company' : 'organization')}. ${!isPersonal ? `I am the ${formData.position || '[Position]'} of ${formData.organization || '[Company/Organization Name]'}. ` : ''}I intend to use this domain for ${purposeText}.

${verificationText}

I kindly request you to review my application and approve the registration of the requested domain. I would appreciate your consideration of my request.

Thank you for your time and consideration. I look forward to the successful registration of my .np domain.

Domain name: ${formData.domainName || 'https://example.com.np'}
${companyDetails}
Primary Name Server: ${formData.primaryNS}
Secondary Name Server: ${formData.secondaryNS}

Sincerely,

${signatoryInfo}
Address: ${formData.address || '[Your Address]'}`;
  };

  const downloadCoverLetter = () => {
    const content = generateCoverLetter();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `np-domain-cover-letter-${formData.domainName?.replace(/[^a-zA-Z0-9]/g, '-') || 'domain'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateCoverLetter());
    alert('Cover letter copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      {/* Noise Overlay */}
      <div className="noise"></div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-[#050505]/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <img src="/logo.png" alt="" className="h-10 w-auto" />
          </Link>
          <div className="hidden md:flex items-center gap-10">
            <Link href="/" className="text-sm font-medium text-white/50 hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/tools/cv-generator" className="text-sm font-medium text-white/50 hover:text-white transition-colors">
              CV Generator
            </Link>
            <Link href="/contact" className="text-sm font-medium text-white/50 hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className="pt-32 pb-20 px-6 mesh-gradient min-h-screen">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <span className="text-cyan-400 text-sm font-bold uppercase tracking-widest">Free Tool</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 mb-4 font-display">
              NP Domain
              <span className="text-gradient"> Search & Register</span>
            </h1>
            <p className="text-white/50 max-w-2xl mx-auto">
              Search for available .np domains and generate a professional cover letter for registration.
            </p>
          </div>

          {/* Domain Search Box */}
          <div className="bento-card p-6 sm:p-8 mb-8">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Search className="w-5 h-5 text-cyan-400" />
              Search Domain Availability
            </h2>

            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all text-lg"
                  placeholder="Enter domain name (e.g., yourname or yourname.com.np)"
                />
                {searchQuery && (
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 text-sm">
                    .com.np
                  </span>
                )}
              </div>
              <button
                onClick={searchDomain}
                disabled={isSearching || !searchQuery.trim()}
                className="px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider bg-gradient-to-r from-cyan-400 to-cyan-500 text-black hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSearching ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Search className="w-5 h-5" />
                )}
                Search
              </button>
            </div>

            {/* Search Results */}
            {searchResult && (
              <div className="mt-6 p-5 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-white">{searchResult.domain}</span>
                    <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-xs font-bold flex items-center gap-1">
                      <ExternalLink className="w-3 h-3" />
                      Verify at registrar
                    </span>
                  </div>
                </div>

                <p className="text-white/60 text-sm mb-4">
                  To confirm availability, please check with the official registrar. We&apos;ve pre-filled this domain in the form below.
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={`https://register.com.np/whois?domain=${searchResult.domain}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg text-sm font-medium hover:bg-cyan-500/30 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Check Availability
                  </a>
                  <a
                    href="https://register.com.np"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm font-medium hover:bg-green-500/30 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Register Free Domain
                  </a>
                </div>

                {/* Suggestions */}
                <div className="mt-5 pt-5 border-t border-white/10">
                  <h4 className="text-sm font-medium text-white/60 mb-3">Alternative Suggestions:</h4>
                  <div className="flex flex-wrap gap-2">
                    {searchResult.suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => useSuggestion(suggestion)}
                        className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                          suggestion === searchResult.domain
                            ? 'bg-cyan-500 text-black font-medium'
                            : 'bg-white/5 text-white/70 hover:bg-white/10'
                        }`}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form */}
            <div className="bento-card p-6 sm:p-8">
              <h2 className="text-xl font-bold mb-6">Cover Letter Generator</h2>

              <div className="space-y-5">
                {/* Purpose */}
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">Purpose</label>
                  <select
                    name="purpose"
                    value={formData.purpose}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500 transition-all appearance-none cursor-pointer"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2306b6d4' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '16px' }}
                  >
                    <option value="Personal" className="bg-[#0a0a0a] text-white">Personal</option>
                    <option value="Company" className="bg-[#0a0a0a] text-white">Company / Business</option>
                    <option value="Organization" className="bg-[#0a0a0a] text-white">Organization (NGO/Non-profit)</option>
                  </select>
                </div>

                {/* Company/Organization Fields (conditional) */}
                {formData.purpose !== 'Personal' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-white/60 mb-2">
                        {formData.purpose === 'Company' ? 'Company Name *' : 'Organization Name *'}
                      </label>
                      <input
                        type="text"
                        name="organization"
                        value={formData.organization}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all"
                        placeholder={formData.purpose === 'Company' ? 'ABC Company Pvt. Ltd.' : 'Your Organization Name'}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-white/60 mb-2">Registration No.</label>
                        <input
                          type="text"
                          name="registrationNo"
                          value={formData.registrationNo}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all"
                          placeholder="12345/67/89"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white/60 mb-2">PAN/VAT No.</label>
                        <input
                          type="text"
                          name="panNo"
                          value={formData.panNo}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all"
                          placeholder="123456789"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white/60 mb-2">Your Position *</label>
                      <input
                        type="text"
                        name="position"
                        value={formData.position}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all"
                        placeholder="Managing Director / CEO / Secretary"
                      />
                    </div>
                  </>
                )}

                {/* Domain Name */}
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">Domain Name *</label>
                  <input
                    type="text"
                    name="domainName"
                    value={formData.domainName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all"
                    placeholder="https://yourname.com.np"
                    required
                  />
                </div>

                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">
                    {formData.purpose === 'Personal' ? 'Full Name *' : 'Authorized Person Name *'}
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all"
                    placeholder={formData.purpose === 'Personal' ? 'Your Full Name' : 'Authorized Person Full Name'}
                    required
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">
                    {formData.purpose === 'Personal' ? 'Address *' : 'Company/Organization Address *'}
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all"
                    placeholder={formData.purpose === 'Personal' ? 'Your Address' : 'Company/Organization Address'}
                    required
                  />
                </div>

                {/* Name Servers */}
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">Name Servers</label>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      name="primaryNS"
                      value={formData.primaryNS}
                      onChange={handleInputChange}
                      className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all text-sm"
                      placeholder="Primary NS"
                    />
                    <input
                      type="text"
                      name="secondaryNS"
                      value={formData.secondaryNS}
                      onChange={handleInputChange}
                      className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-all text-sm"
                      placeholder="Secondary NS"
                    />
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={downloadCoverLetter}
                    className="flex-1 py-4 px-6 rounded-xl font-bold text-sm uppercase tracking-wider bg-gradient-to-r from-cyan-400 to-cyan-500 text-black hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Download
                  </button>
                  <button
                    onClick={copyToClipboard}
                    className="py-4 px-6 rounded-xl font-bold text-sm uppercase tracking-wider border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 transition-all flex items-center justify-center gap-2"
                  >
                    <Copy className="w-5 h-5" />
                    Copy
                  </button>
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="bento-card p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Live Preview</h2>
                <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-bold">
                  Live
                </span>
              </div>

              <div className="bg-white/5 rounded-xl p-6 border border-white/10 max-h-[600px] overflow-y-auto">
                <pre className="text-sm text-white/80 whitespace-pre-wrap font-sans leading-relaxed">
                  {generateCoverLetter()}
                </pre>
              </div>
            </div>
          </div>

          {/* Free Domain Banner */}
          <div className="mt-12 bento-card p-6 sm:p-8 bg-gradient-to-r from-green-500/10 to-cyan-500/10 border-green-500/30">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Get Your Free .NP Domain</h3>
                <p className="text-white/60 text-sm">
                  .np domains are FREE for Nepali citizens. Register your personal or business domain today!
                </p>
              </div>
              <a
                href="https://register.com.np"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-black font-bold rounded-xl hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all flex items-center gap-2"
              >
                <ExternalLink className="w-5 h-5" />
                Register Now - Free
              </a>
            </div>
          </div>

          {/* Info Section */}
          <div className="mt-6 bento-card p-6 sm:p-8">
            <h3 className="text-lg font-bold mb-4">About .NP Domain Registration</h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm text-white/60">
              <div>
                <h4 className="text-cyan-400 font-bold mb-2">Required Documents</h4>
                <ul className="space-y-1">
                  <li>• Citizenship certificate (Personal)</li>
                  <li>• Company registration (Organization)</li>
                  <li>• Cover letter (This tool)</li>
                </ul>
              </div>
              <div>
                <h4 className="text-cyan-400 font-bold mb-2">Domain Types</h4>
                <ul className="space-y-1">
                  <li>• .com.np - Commercial</li>
                  <li>• .org.np - Organizations</li>
                  <li>• .edu.np - Educational</li>
                  <li>• .gov.np - Government</li>
                </ul>
              </div>
              <div>
                <h4 className="text-cyan-400 font-bold mb-2">Registration</h4>
                <ul className="space-y-1">
                  <li>• Registrar: Mercantile Communications</li>
                  <li>• Website: register.com.np</li>
                  <li>• Free for Nepali citizens</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-black font-display"><img src="/logo.png" alt="" className="h-10 w-auto" /></span>
            <span className="text-white/30 text-sm">© {new Date().getFullYear()}</span>
          </div>
          <Link href="/" className="text-white/40 hover:text-cyan-400 text-sm font-medium transition-colors">
            Back to Home
          </Link>
        </div>
      </footer>
    </div>
  );
}
