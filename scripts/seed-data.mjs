import nextEnv from '@next/env';
import { neon } from '@neondatabase/serverless';
import {
  educationalTimelineData,
  navItems,
  profileData,
  socialMediaLinks,
  stackItems,
  workExperiences,
} from '../src/lib/data.ts';

nextEnv.loadEnvConfig(process.cwd());

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is not configured');
}

const sql = neon(databaseUrl);

await sql`
  CREATE TABLE IF NOT EXISTS portfolio_experiences (
    id TEXT PRIMARY KEY,
    company TEXT NOT NULL,
    position TEXT NOT NULL,
    location TEXT NOT NULL,
    start_date TEXT NOT NULL,
    end_date TEXT,
    is_current BOOLEAN NOT NULL,
    description TEXT NOT NULL,
    technologies TEXT[] NOT NULL
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS education_timeline (
    id TEXT PRIMARY KEY,
    date DATE NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT NOT NULL
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS stack_items (
    name TEXT PRIMARY KEY,
    icon TEXT NOT NULL,
    details TEXT NOT NULL,
    url TEXT NOT NULL
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS social_media_links (
    name TEXT PRIMARY KEY,
    url TEXT NOT NULL
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS portfolio_profile (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    full_text TEXT NOT NULL,
    contact_info TEXT NOT NULL
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS navigation_items (
    href TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    sort_order INTEGER NOT NULL
  )
`;

for (const experience of workExperiences) {
  await sql`
    INSERT INTO portfolio_experiences
      (id, company, position, location, start_date, end_date, is_current, description, technologies)
    VALUES
      (${experience.id}, ${experience.company}, ${experience.position}, ${experience.location},
       ${experience.startDate}, ${experience.endDate ?? null}, ${experience.current},
       ${experience.description}, ${experience.technologies})
    ON CONFLICT (id) DO UPDATE SET
      company = EXCLUDED.company,
      position = EXCLUDED.position,
      location = EXCLUDED.location,
      start_date = EXCLUDED.start_date,
      end_date = EXCLUDED.end_date,
      is_current = EXCLUDED.is_current,
      description = EXCLUDED.description,
      technologies = EXCLUDED.technologies
  `;
}

for (const item of educationalTimelineData) {
  const id = `${item.date}-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  await sql`
    INSERT INTO education_timeline (id, date, title, description, image_url)
    VALUES (${id}, ${item.date}, ${item.title}, ${item.description}, ${item.imageUrl})
    ON CONFLICT (id) DO UPDATE SET
      date = EXCLUDED.date,
      title = EXCLUDED.title,
      description = EXCLUDED.description,
      image_url = EXCLUDED.image_url
  `;
}

for (const item of stackItems) {
  await sql`
    INSERT INTO stack_items (name, icon, details, url)
    VALUES (${item.name}, ${item.icon}, ${item.details}, ${item.url})
    ON CONFLICT (name) DO UPDATE SET
      icon = EXCLUDED.icon,
      details = EXCLUDED.details,
      url = EXCLUDED.url
  `;
}

for (const item of socialMediaLinks) {
  await sql`
    INSERT INTO social_media_links (name, url)
    VALUES (${item.name}, ${item.url})
    ON CONFLICT (name) DO UPDATE SET url = EXCLUDED.url
  `;
}

await sql`
  INSERT INTO portfolio_profile (id, title, full_text, contact_info)
  VALUES ('main', ${profileData.title}, ${profileData.fullText}, ${profileData.contactInfo})
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    full_text = EXCLUDED.full_text,
    contact_info = EXCLUDED.contact_info
`;

for (const [index, item] of navItems.entries()) {
  await sql`
    INSERT INTO navigation_items (href, name, sort_order)
    VALUES (${item.href}, ${item.name}, ${index})
    ON CONFLICT (href) DO UPDATE SET
      name = EXCLUDED.name,
      sort_order = EXCLUDED.sort_order
  `;
}

const [counts] = await sql`
  SELECT
    (SELECT count(*)::int FROM portfolio_experiences) AS experiences,
    (SELECT count(*)::int FROM education_timeline) AS education_timeline,
    (SELECT count(*)::int FROM stack_items) AS stack_items,
    (SELECT count(*)::int FROM social_media_links) AS social_links,
    (SELECT count(*)::int FROM portfolio_profile) AS profiles,
    (SELECT count(*)::int FROM navigation_items) AS navigation_items
`;

console.log('Portfolio content seeded:', counts);
