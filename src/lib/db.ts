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
  slug?: string;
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

export interface ProjectRecord extends Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string | null;
  technologies: string[];
  category: string;
  featured: boolean;
  live_url: string | null;
  github_url: string | null;
  created_at: string;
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
  level: number;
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
  id?: string;
  institution: string;
  degree: string;
  year: string;
  field?: string;
  start_date?: string | null;
  end_date?: string | null;
  current?: boolean;
  description?: string;
}

export interface SkillInput {
  name: string;
  category: string;
  level: number;
  icon: string;
  details: string;
  url: string;
}

export interface ExperienceInput {
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationInput {
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  description: string;
}

export interface BlogPostInput {
  title: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  tags: string[];
  published: boolean;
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
    SELECT name, icon, details, url, level
    FROM stack_items
    ORDER BY sort_order ASC
  `;
  return result.map((row) => ({
    name: row.name,
    icon: row.icon,
    details: row.details,
    url: row.url,
    level: row.level,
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

export async function createSocialMediaLink(link: SocialMediaLink) {
  const result = await sql`
    INSERT INTO social_media_links (name, url, sort_order)
    VALUES (
      ${link.name},
      ${link.url},
      (SELECT COALESCE(MAX(sort_order), -1) + 1 FROM social_media_links)
    )
    RETURNING name, url
  `;
  return result[0];
}

export async function updateSocialMediaLink(name: string, link: SocialMediaLink) {
  const result = await sql`
    UPDATE social_media_links
    SET name = ${link.name}, url = ${link.url}
    WHERE name = ${name}
    RETURNING name, url
  `;
  return result[0];
}

export async function deleteSocialMediaLink(name: string) {
  const result = await sql`
    DELETE FROM social_media_links WHERE name = ${name} RETURNING name
  `;
  return result.length > 0;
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

export async function updatePortfolioProfile(profile: PortfolioProfile): Promise<PortfolioProfile> {
  const result = await sql`
    UPDATE portfolio_profile
    SET title = ${profile.title},
        full_text = ${profile.fullText},
        contact_info = ${profile.contactInfo},
        full_name = ${profile.fullName},
        email = ${profile.email},
        phone = ${profile.phone},
        address = ${profile.address},
        linkedin = ${profile.linkedin},
        website = ${profile.website},
        cv_summary = ${profile.cvSummary}
    WHERE id = 'main'
    RETURNING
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
  `;

  if (!result[0]) {
    throw new Error('Portfolio profile is missing from the database');
  }

  return result[0] as PortfolioProfile;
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

export async function updateProjectBySlug(slug: string, project: Project) {
  const result = await sql`
    UPDATE projects
    SET title = ${project.title},
        description = ${project.description},
        image = ${project.image ?? null},
        technologies = ${project.technologies},
        category = ${project.category},
        featured = ${project.featured},
        live_url = ${project.live_url ?? null},
        github_url = ${project.github_url ?? null}
    WHERE slug = ${slug}
    RETURNING *
  `;
  return result[0] ? toProjectRecord(result[0]) : undefined;
}

export async function deleteProjectBySlug(slug: string) {
  const result = await sql`DELETE FROM projects WHERE slug = ${slug} RETURNING slug`;
  return result.length > 0;
}

export async function getAdminSkills() {
  return sql`
    SELECT
      name AS id, name, category, level, icon, details, url
    FROM stack_items
    ORDER BY sort_order ASC, name ASC
  `;
}

export async function createSkill(skill: SkillInput) {
  const result = await sql`
    INSERT INTO stack_items (name, category, level, icon, details, url, sort_order)
    VALUES (
      ${skill.name}, ${skill.category}, ${skill.level}, ${skill.icon},
      ${skill.details}, ${skill.url},
      (SELECT COALESCE(MAX(sort_order), -1) + 1 FROM stack_items)
    )
    RETURNING name AS id, name, category, level, icon, details, url
  `;
  return result[0];
}

export async function updateSkill(id: string, skill: SkillInput) {
  const result = await sql`
    UPDATE stack_items
    SET name = ${skill.name},
        category = ${skill.category},
        level = ${skill.level},
        icon = ${skill.icon},
        details = ${skill.details},
        url = ${skill.url}
    WHERE name = ${id}
    RETURNING name AS id, name, category, level, icon, details, url
  `;
  return result[0];
}

export async function deleteSkill(id: string) {
  const result = await sql`DELETE FROM stack_items WHERE name = ${id} RETURNING name`;
  return result.length > 0;
}

export async function getAdminExperiences() {
  return sql`
    SELECT
      id, company, position, location,
      start_date AS "startDate", end_date AS "endDate",
      is_current AS current, description, responsibilities, technologies
    FROM portfolio_experiences
    ORDER BY start_date DESC, id ASC
  `;
}

export async function createExperience(id: string, experience: ExperienceInput) {
  const result = await sql`
    INSERT INTO portfolio_experiences
      (id, company, position, location, start_date, end_date, is_current,
       description, responsibilities, technologies)
    VALUES
      (${id}, ${experience.company}, ${experience.position}, ${experience.location},
       ${experience.startDate}, ${experience.endDate}, ${experience.current},
       ${experience.description}, ${experience.responsibilities}, ${experience.technologies})
    RETURNING
      id, company, position, location,
      start_date AS "startDate", end_date AS "endDate",
      is_current AS current, description, responsibilities, technologies
  `;
  return result[0];
}

export async function updateExperience(id: string, experience: ExperienceInput) {
  const result = await sql`
    UPDATE portfolio_experiences
    SET company = ${experience.company},
        position = ${experience.position},
        location = ${experience.location},
        start_date = ${experience.startDate},
        end_date = ${experience.endDate},
        is_current = ${experience.current},
        description = ${experience.description},
        responsibilities = ${experience.responsibilities},
        technologies = ${experience.technologies}
    WHERE id = ${id}
    RETURNING
      id, company, position, location,
      start_date AS "startDate", end_date AS "endDate",
      is_current AS current, description, responsibilities, technologies
  `;
  return result[0];
}

export async function deleteExperience(id: string) {
  const result = await sql`
    DELETE FROM portfolio_experiences WHERE id = ${id} RETURNING id
  `;
  return result.length > 0;
}

export async function getAdminEducation() {
  return sql`
    SELECT
      id, institution AS school, degree, field,
      start_date AS "startDate", end_date AS "endDate",
      current, description
    FROM cv_education
    ORDER BY sort_order ASC, start_date DESC NULLS LAST
  `;
}

export async function createEducation(id: string, education: EducationInput) {
  const year = `${education.startDate.slice(0, 4)} - ${
    education.current ? 'Present' : education.endDate?.slice(0, 4) ?? ''
  }`;
  const result = await sql`
    INSERT INTO cv_education
      (id, institution, degree, field, start_date, end_date, current, description, year, sort_order)
    VALUES
      (${id}, ${education.school}, ${education.degree}, ${education.field},
       ${education.startDate}, ${education.endDate}, ${education.current},
       ${education.description}, ${year},
       (SELECT COALESCE(MAX(sort_order), -1) + 1 FROM cv_education))
    RETURNING
      id, institution AS school, degree, field,
      start_date AS "startDate", end_date AS "endDate",
      current, description
  `;
  return result[0];
}

export async function updateEducation(id: string, education: EducationInput) {
  const year = `${education.startDate.slice(0, 4)} - ${
    education.current ? 'Present' : education.endDate?.slice(0, 4) ?? ''
  }`;
  const result = await sql`
    UPDATE cv_education
    SET institution = ${education.school},
        degree = ${education.degree},
        field = ${education.field},
        start_date = ${education.startDate},
        end_date = ${education.endDate},
        current = ${education.current},
        description = ${education.description},
        year = ${year}
    WHERE id = ${id}
    RETURNING
      id, institution AS school, degree, field,
      start_date AS "startDate", end_date AS "endDate",
      current, description
  `;
  return result[0];
}

export async function deleteEducation(id: string) {
  const result = await sql`DELETE FROM cv_education WHERE id = ${id} RETURNING id`;
  return result.length > 0;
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

export async function getContactMessages(limit = 100) {
  const result = await sql`
    SELECT
      id, name, email, subject, message, read,
      created_at AS "createdAt"
    FROM contact_messages
    ORDER BY created_at DESC
    LIMIT ${limit}
  `;
  return result;
}

export async function markContactMessageRead(id: number) {
  const result = await sql`
    UPDATE contact_messages SET read = true WHERE id = ${id} RETURNING id
  `;
  return result.length > 0;
}

export async function deleteContactMessage(id: number) {
  const result = await sql`DELETE FROM contact_messages WHERE id = ${id} RETURNING id`;
  return result.length > 0;
}

export async function getAdminStats() {
  const [stats] = await sql`
    SELECT
      (SELECT count(*)::int FROM projects) AS projects,
      (SELECT count(*)::int FROM stack_items) AS skills,
      (SELECT count(*)::int FROM portfolio_experiences) AS experiences,
      (SELECT count(*)::int FROM cv_education) AS education,
      (SELECT count(*)::int FROM contact_messages) AS messages,
      (SELECT count(*)::int FROM blog_posts) AS posts
  `;
  return stats;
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

export async function getAllBlogPosts() {
  return sql`
    SELECT
      id, slug, title, excerpt, content, cover_image AS "coverImage",
      tags, published, created_at AS "createdAt", updated_at AS "updatedAt"
    FROM blog_posts
    ORDER BY created_at DESC
  `;
}

export async function createBlogPost(post: BlogPost) {
  const result = await sql`
    INSERT INTO blog_posts (slug, title, excerpt, content, cover_image, tags, published)
    VALUES (${post.slug}, ${post.title}, ${post.excerpt}, ${post.content}, ${post.cover_image}, ${post.tags}, ${post.published})
    RETURNING *
  `;
  return result[0];
}

export async function updateBlogPost(slug: string, post: BlogPostInput) {
  const result = await sql`
    UPDATE blog_posts
    SET title = ${post.title},
        excerpt = ${post.excerpt},
        content = ${post.content},
        cover_image = ${post.coverImage},
        tags = ${post.tags},
        published = ${post.published},
        updated_at = CURRENT_TIMESTAMP
    WHERE slug = ${slug}
    RETURNING *
  `;
  return result[0];
}

export async function deleteBlogPost(slug: string) {
  const result = await sql`DELETE FROM blog_posts WHERE slug = ${slug} RETURNING slug`;
  return result.length > 0;
}

// Projects
export async function getProjects(featured?: boolean) {
  let result;
  if (featured !== undefined) {
    result = await sql`
      SELECT * FROM projects WHERE featured = ${featured} ORDER BY created_at DESC
    `;
  } else {
    result = await sql`
      SELECT * FROM projects ORDER BY created_at DESC
    `;
  }
  return result.map(toProjectRecord);
}

export async function createProject(project: Project) {
  const result = await sql`
    INSERT INTO projects
      (slug, title, description, image, technologies, category, featured, live_url, github_url)
    VALUES
      (${project.slug}, ${project.title}, ${project.description}, ${project.image},
       ${project.technologies}, ${project.category}, ${project.featured},
       ${project.live_url}, ${project.github_url})
    RETURNING *
  `;
  return result[0] ? toProjectRecord(result[0]) : undefined;
}

function toProjectRecord(row: Record<string, any>): ProjectRecord {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    image: row.image,
    technologies: row.technologies,
    category: row.category,
    featured: row.featured,
    live_url: row.live_url,
    github_url: row.github_url,
    created_at: row.created_at,
  };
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
