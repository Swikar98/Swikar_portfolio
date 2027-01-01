import { neon } from '@neondatabase/serverless';

// Initialize Neon client
const sql = neon(process.env.DATABASE_URL!);

export { sql };

// Types
export interface ContactMessage {
  id?: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at?: string;
}

export interface BlogPost {
  id?: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image?: string;
  tags: string[];
  published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Project {
  id?: number;
  title: string;
  description: string;
  image?: string;
  technologies: string[];
  category: string;
  featured: boolean;
  live_url?: string;
  github_url?: string;
  created_at?: string;
}

export interface AdminUser {
  id?: number;
  email: string;
  password: string;
  name: string;
  created_at?: string;
}

export interface PortfolioExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  description: string;
  technologies: string[];
}

export interface StackItem {
  name: string;
  icon: string;
  details: string;
  url: string;
}

export interface SocialMediaLink {
  name: string;
  url: string;
}

export interface PortfolioProfile {
  title: string;
  fullText: string;
  contactInfo: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  website: string;
  cvSummary: string;
}

export interface CvEducation {
  institution: string;
  degree: string;
  year: string;
}

// Database functions

export async function getPortfolioExperiences(): Promise<PortfolioExperience[]> {
  const result = await sql`
    SELECT
      id,
      company,
      position,
      location,
      start_date AS "startDate",
      end_date AS "endDate",
      is_current AS current,
      description,
      technologies
    FROM portfolio_experiences
    ORDER BY start_date DESC, id ASC
  `;
  return result.map((row) => ({
    id: row.id,
    company: row.company,
    position: row.position,
    location: row.location,
    startDate: row.startDate,
    endDate: row.endDate,
    current: row.current,
    description: row.description,
    technologies: row.technologies,
  }));
}

export async function getStackItems(): Promise<StackItem[]> {
  const result = await sql`
    SELECT name, icon, details, url
    FROM stack_items
    ORDER BY sort_order ASC
  `;
  return result.map((row) => ({
    name: row.name,
    icon: row.icon,
    details: row.details,
    url: row.url,
  }));
}

export async function getSocialMediaLinks(): Promise<SocialMediaLink[]> {
  const result = await sql`
    SELECT name, url
    FROM social_media_links
    ORDER BY sort_order ASC
  `;
  return result.map((row) => ({
    name: row.name,
    url: row.url,
  }));
}

export async function getPortfolioProfile(): Promise<PortfolioProfile> {
  const result = await sql`
    SELECT
      title,
      full_text AS "fullText",
      contact_info AS "contactInfo",
      full_name AS "fullName",
      email,
      phone,
      address,
      linkedin,
      website,
      cv_summary AS "cvSummary"
    FROM portfolio_profile
    WHERE id = 'main'
  `;

  if (!result[0]) {
    throw new Error('Portfolio profile is missing from the database');
  }

  const profile = result[0];
  return {
    title: profile.title,
    fullText: profile.fullText,
    contactInfo: profile.contactInfo,
    fullName: profile.fullName,
    email: profile.email,
    phone: profile.phone,
    address: profile.address,
    linkedin: profile.linkedin,
    website: profile.website,
    cvSummary: profile.cvSummary,
  };
}

export async function getCvEducation(): Promise<CvEducation[]> {
  const result = await sql`
    SELECT institution, degree, year
    FROM cv_education
    ORDER BY sort_order ASC
  `;
  return result.map((row) => ({
    institution: row.institution,
    degree: row.degree,
    year: row.year,
  }));
}

// Contact Messages
export async function saveContactMessage(message: ContactMessage) {
  const result = await sql`
    INSERT INTO contact_messages (name, email, subject, message)
    VALUES (${message.name}, ${message.email}, ${message.subject}, ${message.message})
    RETURNING *
  `;
  return result[0];
}

export async function getContactMessages() {
  const result = await sql`
    SELECT * FROM contact_messages ORDER BY created_at DESC
  `;
  return result;
}

// Blog Posts
export async function getBlogPosts(published = true) {
  const result = await sql`
    SELECT * FROM blog_posts
    WHERE published = ${published}
    ORDER BY created_at DESC
  `;
  return result;
}

export async function getBlogPostBySlug(slug: string) {
  const result = await sql`
    SELECT * FROM blog_posts WHERE slug = ${slug}
  `;
  return result[0];
}

export async function createBlogPost(post: BlogPost) {
  const result = await sql`
    INSERT INTO blog_posts (slug, title, excerpt, content, cover_image, tags, published)
    VALUES (${post.slug}, ${post.title}, ${post.excerpt}, ${post.content}, ${post.cover_image}, ${post.tags}, ${post.published})
    RETURNING *
  `;
  return result[0];
}

// Projects
export async function getProjects(featured?: boolean) {
  if (featured !== undefined) {
    const result = await sql`
      SELECT * FROM projects WHERE featured = ${featured} ORDER BY created_at DESC
    `;
    return result;
  }
  const result = await sql`
    SELECT * FROM projects ORDER BY created_at DESC
  `;
  return result;
}

export async function createProject(project: Project) {
  const result = await sql`
    INSERT INTO projects (title, description, image, technologies, category, featured, live_url, github_url)
    VALUES (${project.title}, ${project.description}, ${project.image}, ${project.technologies}, ${project.category}, ${project.featured}, ${project.live_url}, ${project.github_url})
    RETURNING *
  `;
  return result[0];
}

// Admin Users
export async function getAdminByEmail(email: string) {
  const result = await sql`
    SELECT * FROM admin_users WHERE email = ${email}
  `;
  return result[0];
}

export async function createAdminUser(user: AdminUser) {
  const result = await sql`
    INSERT INTO admin_users (email, password, name)
    VALUES (${user.email}, ${user.password}, ${user.name})
    RETURNING id, email, name, created_at
  `;
  return result[0];
}

// Initialize database tables
export async function initDatabase() {
  await sql`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      subject VARCHAR(500),
      message TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id SERIAL PRIMARY KEY,
      slug VARCHAR(255) UNIQUE NOT NULL,
      title VARCHAR(500) NOT NULL,
      excerpt TEXT,
      content TEXT,
      cover_image VARCHAR(500),
      tags TEXT[],
      published BOOLEAN DEFAULT false,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS projects (
      id SERIAL PRIMARY KEY,
      title VARCHAR(500) NOT NULL,
      description TEXT,
      image VARCHAR(500),
      technologies TEXT[],
      category VARCHAR(255),
      featured BOOLEAN DEFAULT false,
      live_url VARCHAR(500),
      github_url VARCHAR(500),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS admin_users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      name VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  return { success: true };
}
