import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function GET() {
  try {
    // Seed Projects
    await sql`
      INSERT INTO projects (title, description, image, technologies, category, featured, live_url)
      VALUES
        ('Career Awareness Program at Caspian College', 'Conducted an interactive awareness session for college students on "How to Start a Job While in College". Engaged with students through Q&A sessions, shared real-world experiences, and provided guidance on building skills, networking, and freelancing opportunities.', '/Presentation.jpeg', ARRAY['Public Speaking', 'Student Interactions', 'Career Guidance', 'Mentorship'], 'Community', true, NULL),
        ('Job Matchy Platform', 'A comprehensive job matching platform connecting job seekers with employers across Nepal and Japan. Built a full-stack solution featuring real-time job recommendations, advanced search filters, employer dashboards, applicant tracking system, and multilingual support.', '/swikar.jpg', ARRAY['Vue.js', 'Nuxt.js', 'Django', 'PostgreSQL'], 'Web Application', true, 'https://jobmatchy.com'),
        ('Merojob Browser Extension', 'Developed a Chrome browser extension to enhance user experience on Nepal''s leading job portal. Features include one-click job applications, saved job alerts, quick profile access, and notification system for new matching positions.', NULL, ARRAY['JavaScript', 'Chrome API', 'Vue.js'], 'Browser Extension', true, NULL),
        ('Data Scraping System', 'Designed and implemented a robust automated web scraping system for collecting and analyzing job market data across multiple platforms. Built custom scrapers using Python and Scrapy framework.', NULL, ARRAY['Python', 'Scrapy', 'PostgreSQL'], 'Data Engineering', false, NULL),
        ('Energy Management Dashboard', 'Built a comprehensive dashboard for monitoring and managing soil energy systems at Himaberry. Features include real-time sensor data visualization and energy consumption analytics.', NULL, ARRAY['Vue.js', 'Django', 'Chart.js'], 'Web Application', false, NULL)
      ON CONFLICT DO NOTHING
    `;

    // Seed Blog Posts
    await sql`
      INSERT INTO blog_posts (slug, title, excerpt, content, cover_image, tags, published)
      VALUES
        ('how-to-start-career-while-in-college', 'How to Start Your Career While Still in College', 'A comprehensive guide for college students on building skills, networking, and landing your first job or freelance gig while balancing academics.', 'Starting your career while still in college can seem daunting, but it is one of the best decisions you can make. Here are some tips to get started...', '/Presentation.jpeg', ARRAY['Career', 'Students', 'Freelancing', 'Tips'], true),
        ('getting-started-with-vue-nuxt', 'Getting Started with Vue.js and Nuxt.js in 2026', 'Learn how to build modern web applications with Vue.js and Nuxt.js. From setup to deployment, this guide covers everything you need to know.', 'Vue.js and Nuxt.js are powerful frameworks for building modern web applications. In this guide, we will cover the basics...', NULL, ARRAY['Vue.js', 'Nuxt.js', 'Tutorial', 'Web Development'], true),
        ('django-rest-framework-best-practices', 'Django REST Framework Best Practices', 'Build robust and scalable APIs with Django REST Framework. Learn about serializers, viewsets, authentication, and performance optimization.', 'Django REST Framework (DRF) is the go-to toolkit for building Web APIs in Python. Here are some best practices...', NULL, ARRAY['Django', 'Python', 'API', 'Backend'], true),
        ('freelancing-in-nepal', 'A Complete Guide to Freelancing in Nepal', 'Everything you need to know about starting your freelancing career in Nepal. From finding clients to handling payments and taxes.', 'Freelancing has become a popular career choice in Nepal. Here is everything you need to know to get started...', NULL, ARRAY['Freelancing', 'Nepal', 'Career', 'Remote Work'], true),
        ('building-chrome-extensions', 'Building Chrome Extensions with Vue.js', 'Step-by-step tutorial on creating browser extensions using Vue.js. Learn how I built the Merojob extension and tips for publishing.', 'Chrome extensions are a great way to enhance browser functionality. In this tutorial, we will build one with Vue.js...', NULL, ARRAY['Chrome Extension', 'Vue.js', 'JavaScript', 'Tutorial'], true)
      ON CONFLICT (slug) DO NOTHING
    `;

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully with projects and blog posts'
    });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json(
      { error: 'Failed to seed database', details: String(error) },
      { status: 500 }
    );
  }
}
