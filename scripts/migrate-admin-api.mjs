import nextEnv from '@next/env';
import { neon } from '@neondatabase/serverless';

nextEnv.loadEnvConfig(process.cwd());

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is not configured');
}

const sql = neon(databaseUrl);

await sql`
  CREATE TABLE IF NOT EXISTS portfolio_migrations (
    name TEXT PRIMARY KEY,
    applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS projects (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    image TEXT,
    technologies TEXT[] NOT NULL DEFAULT '{}',
    category TEXT NOT NULL DEFAULT '',
    featured BOOLEAN NOT NULL DEFAULT false,
    live_url TEXT,
    github_url TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`;

await sql`
  ALTER TABLE projects
  ADD COLUMN IF NOT EXISTS slug TEXT
`;

await sql`
  WITH project_slugs AS (
    SELECT
      id,
      trim(both '-' from regexp_replace(lower(title), '[^a-z0-9]+', '-', 'g')) AS base_slug,
      count(*) OVER (
        PARTITION BY trim(both '-' from regexp_replace(lower(title), '[^a-z0-9]+', '-', 'g'))
      ) AS duplicate_count
    FROM projects
  )
  UPDATE projects
  SET slug = CASE
    WHEN project_slugs.duplicate_count > 1
      THEN project_slugs.base_slug || '-' || projects.id
    ELSE project_slugs.base_slug
  END
  FROM project_slugs
  WHERE projects.id = project_slugs.id
    AND (projects.slug IS NULL OR projects.slug = '')
`;

await sql`
  CREATE UNIQUE INDEX IF NOT EXISTS projects_slug_unique
  ON projects (slug)
`;

await sql`
  CREATE TABLE IF NOT EXISTS blog_posts (
    id SERIAL PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL DEFAULT '',
    content TEXT NOT NULL DEFAULT '',
    cover_image TEXT,
    tags TEXT[] NOT NULL DEFAULT '{}',
    published BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS contact_messages (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL,
    read BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`;

await sql`
  ALTER TABLE contact_messages
  ADD COLUMN IF NOT EXISTS subject TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS read BOOLEAN NOT NULL DEFAULT false
`;

await sql`
  CREATE TABLE IF NOT EXISTS stack_items (
    name TEXT PRIMARY KEY,
    icon TEXT NOT NULL DEFAULT '',
    details TEXT NOT NULL DEFAULT '',
    url TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0,
    category TEXT NOT NULL DEFAULT 'Tools',
    level INTEGER NOT NULL DEFAULT 80
  )
`;

await sql`
  ALTER TABLE stack_items
  ADD COLUMN IF NOT EXISTS category TEXT NOT NULL DEFAULT 'Tools',
  ADD COLUMN IF NOT EXISTS level INTEGER NOT NULL DEFAULT 80
`;

const [skillCategoriesMigration] = await sql`
  SELECT name
  FROM portfolio_migrations
  WHERE name = 'admin-api-skill-categories-v1'
`;

if (!skillCategoriesMigration) {
  await sql`
    UPDATE stack_items
    SET category = CASE
      WHEN name IN ('React 19', 'React 18', 'Vue.js', 'Nuxt.js', 'Tailwind CSS', 'shadcn/ui', 'React Hook Form')
        THEN 'Frontend'
      WHEN name IN ('Python 3', 'Django 4.3', 'Django REST Framework', 'PostgreSQL', 'MySQL', 'REST APIs')
        THEN 'Backend'
      ELSE 'Tools'
    END
  `;
  await sql`
    INSERT INTO portfolio_migrations (name)
    VALUES ('admin-api-skill-categories-v1')
    ON CONFLICT (name) DO NOTHING
  `;
}

await sql`
  CREATE TABLE IF NOT EXISTS portfolio_experiences (
    id TEXT PRIMARY KEY,
    company TEXT NOT NULL,
    position TEXT NOT NULL,
    location TEXT NOT NULL DEFAULT '',
    start_date TEXT NOT NULL,
    end_date TEXT,
    is_current BOOLEAN NOT NULL DEFAULT false,
    description TEXT NOT NULL DEFAULT '',
    responsibilities TEXT[] NOT NULL DEFAULT '{}',
    technologies TEXT[] NOT NULL DEFAULT '{}'
  )
`;

await sql`
  ALTER TABLE portfolio_experiences
  ADD COLUMN IF NOT EXISTS responsibilities TEXT[] NOT NULL DEFAULT '{}'
`;

await sql`
  CREATE TABLE IF NOT EXISTS cv_education (
    id TEXT PRIMARY KEY,
    institution TEXT NOT NULL,
    degree TEXT NOT NULL,
    year TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0,
    field TEXT NOT NULL DEFAULT '',
    start_date DATE,
    end_date DATE,
    current BOOLEAN NOT NULL DEFAULT false,
    description TEXT NOT NULL DEFAULT ''
  )
`;

await sql`
  ALTER TABLE cv_education
  ADD COLUMN IF NOT EXISTS field TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS start_date DATE,
  ADD COLUMN IF NOT EXISTS end_date DATE,
  ADD COLUMN IF NOT EXISTS current BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS description TEXT NOT NULL DEFAULT ''
`;

await sql`
  UPDATE cv_education
  SET
    field = CASE
      WHEN institution = 'Danfe College' THEN 'Computer Applications'
      ELSE 'Higher Secondary'
    END,
    start_date = to_date(split_part(regexp_replace(year, '\\s', '', 'g'), '-', 1) || '-01-01', 'YYYY-MM-DD'),
    end_date = to_date(split_part(regexp_replace(year, '\\s', '', 'g'), '-', 2) || '-01-01', 'YYYY-MM-DD')
  WHERE start_date IS NULL
    AND year ~ '^[0-9]{4}[[:space:]]*-[[:space:]]*[0-9]{4}$'
`;

console.log('Admin API database schema is ready.');
