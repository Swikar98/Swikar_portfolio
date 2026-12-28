'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamic import for Quill to avoid SSR issues
const ReactQuill = dynamic(() => import('react-quill-new'), {
  ssr: false,
  loading: () => <div className="h-48 bg-white/5 rounded-xl animate-pulse"></div>
});

import 'react-quill-new/dist/quill.snow.css';

const quillModules = {
  toolbar: [
    [{ 'header': [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
    ['link'],
    ['clean']
  ],
};

const quillFormats = [
  'header',
  'bold', 'italic', 'underline', 'strike',
  'list', 'bullet',
  'link'
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
  });
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // Create mailto link with form data
    const plainTextMessage = message.replace(/<[^>]*>/g, ''); // Strip HTML tags for mailto
    const mailtoLink = `mailto:swikarsingh123@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${plainTextMessage}`
    )}`;

    // Open mail client
    window.location.href = mailtoLink;

    setStatus('sent');

    // Reset form after delay
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '' });
      setMessage('');
      setStatus('idle');
    }, 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name & Email Row */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-white/60 mb-2">
            Your Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-white/60 mb-2">
            Your Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
            placeholder="john@example.com"
          />
        </div>
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-white/60 mb-2">
          Subject
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleInputChange}
          required
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
          placeholder="Project Inquiry"
        />
      </div>

      {/* Message with Quill Editor */}
      <div>
        <label className="block text-sm font-medium text-white/60 mb-2">
          Message
        </label>
        <div className="quill-wrapper rounded-xl overflow-hidden border border-white/10 focus-within:border-cyan-500 transition-all">
          <ReactQuill
            theme="snow"
            value={message}
            onChange={setMessage}
            modules={quillModules}
            formats={quillFormats}
            placeholder="Write your message here..."
            className="bg-white/5"
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={status === 'sending'}
        className={`w-full py-4 px-8 rounded-xl font-bold text-sm uppercase tracking-wider transition-all ${
          status === 'sent'
            ? 'bg-green-500 text-white'
            : status === 'sending'
            ? 'bg-cyan-500/50 text-white cursor-wait'
            : 'bg-gradient-to-r from-cyan-400 to-cyan-500 text-black hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]'
        }`}
      >
        {status === 'sent' ? 'Message Sent!' : status === 'sending' ? 'Opening Mail...' : 'Send Message'}
      </button>

      {status === 'sent' && (
        <p className="text-center text-green-400 text-sm">
          Your mail client should open with the message. Send it to complete!
        </p>
      )}
    </form>
  );
}
