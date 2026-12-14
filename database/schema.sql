-- Dev Software Hub Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Categories enum
CREATE TYPE software_category AS ENUM ('FE', 'BE', 'DB', 'MIDDLEWARE');

-- Software table
CREATE TABLE software (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  long_description TEXT,
  category software_category NOT NULL,
  tags TEXT[] DEFAULT '{}',
  website TEXT NOT NULL,
  repository TEXT,
  license TEXT NOT NULL,
  logo_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Software versions table
CREATE TABLE software_versions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  software_id UUID NOT NULL REFERENCES software(id) ON DELETE CASCADE,
  version TEXT NOT NULL,
  download_url TEXT NOT NULL,
  release_notes TEXT,
  release_date TIMESTAMPTZ NOT NULL,
  is_latest BOOLEAN DEFAULT false,
  platform TEXT,
  file_size TEXT,
  checksum TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(software_id, version)
);

-- Contributions table
CREATE TABLE contributions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type TEXT NOT NULL CHECK (type IN ('new_software', 'update', 'report_broken_link')),
  software_name TEXT NOT NULL,
  software_url TEXT,
  category software_category,
  description TEXT NOT NULL,
  reporter_email TEXT,
  reporter_github TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_software_category ON software(category);
CREATE INDEX idx_software_slug ON software(slug);
CREATE INDEX idx_software_is_active ON software(is_active);
CREATE INDEX idx_software_tags ON software USING GIN(tags);
CREATE INDEX idx_versions_software_id ON software_versions(software_id);
CREATE INDEX idx_versions_is_latest ON software_versions(is_latest) WHERE is_latest = true;
CREATE INDEX idx_contributions_status ON contributions(status);

-- Row Level Security
ALTER TABLE software ENABLE ROW LEVEL SECURITY;
ALTER TABLE software_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE contributions ENABLE ROW LEVEL SECURITY;

-- Public read access for software and versions
CREATE POLICY "Public read access for software" ON software
  FOR SELECT USING (is_active = true);

CREATE POLICY "Public read access for versions" ON software_versions
  FOR SELECT USING (true);

-- Authenticated users can insert contributions
CREATE POLICY "Authenticated users can insert contributions" ON contributions
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Users can read their own contributions
CREATE POLICY "Users can read own contributions" ON contributions
  FOR SELECT USING (auth.uid() = auth.uid());

-- Admins can manage everything (requires admin role)
-- CREATE POLICY "Admin full access" ON software FOR ALL USING (auth.jwt() ->> 'role' = 'admin');

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for software table
CREATE TRIGGER update_software_updated_at
  BEFORE UPDATE ON software
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to ensure only one latest version per software
CREATE OR REPLACE FUNCTION ensure_single_latest_version()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.is_latest THEN
    UPDATE software_versions
    SET is_latest = false
    WHERE software_id = NEW.software_id AND id != NEW.id;
  END IF;
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER trigger_ensure_single_latest
  BEFORE INSERT OR UPDATE ON software_versions
  FOR EACH ROW
  EXECUTE FUNCTION ensure_single_latest_version();

-- Sample data for testing
INSERT INTO software (name, slug, description, long_description, category, tags, website, repository, license, logo_url) VALUES
(
  'React',
  'react',
  'A JavaScript library for building user interfaces',
  'React makes it painless to create interactive UIs. Design simple views for each state in your application, and React will efficiently update and render just the right components when your data changes.',
  'FE',
  ARRAY['ui', 'library', 'component-based', 'virtual-dom'],
  'https://react.dev',
  'https://github.com/facebook/react',
  'MIT',
  'https://raw.githubusercontent.com/github/explore/main/topics/react/react.png'
),
(
  'Vue.js',
  'vuejs',
  'The Progressive JavaScript Framework',
  'Vue.js is an approachable, performant and versatile framework for building web user interfaces.',
  'FE',
  ARRAY['framework', 'progressive', 'composition-api'],
  'https://vuejs.org',
  'https://github.com/vuejs/core',
  'MIT',
  'https://raw.githubusercontent.com/github/explore/main/topics/vue/vue.png'
),
(
  'Node.js',
  'nodejs',
  'JavaScript runtime built on Chrome V8 engine',
  'Node.js is an open-source, cross-platform JavaScript runtime environment that runs on Chrome V8 engine and executes JavaScript code outside a web browser.',
  'BE',
  ARRAY['runtime', 'server-side', 'event-driven'],
  'https://nodejs.org',
  'https://github.com/nodejs/node',
  'MIT',
  'https://raw.githubusercontent.com/github/explore/main/topics/nodejs/nodejs.png'
),
(
  'PostgreSQL',
  'postgresql',
  'Advanced open source relational database',
  'PostgreSQL is a powerful, open source object-relational database system with over 35 years of active development.',
  'DB',
  ARRAY['relational', 'sql', 'acid', 'extensible'],
  'https://www.postgresql.org',
  'https://github.com/postgres/postgres',
  'PostgreSQL License',
  'https://raw.githubusercontent.com/github/explore/main/topics/postgresql/postgresql.png'
),
(
  'Redis',
  'redis',
  'In-memory data structure store',
  'Redis is an open source, in-memory data structure store, used as a database, cache, and message broker.',
  'DB',
  ARRAY['key-value', 'cache', 'in-memory', 'pub-sub'],
  'https://redis.io',
  'https://github.com/redis/redis',
  'BSD-3-Clause',
  'https://raw.githubusercontent.com/github/explore/main/topics/redis/redis.png'
),
(
  'Docker',
  'docker',
  'Platform for developing, shipping, and running applications in containers',
  'Docker enables you to separate your applications from your infrastructure so you can deliver software quickly.',
  'MIDDLEWARE',
  ARRAY['containerization', 'devops', 'deployment'],
  'https://www.docker.com',
  'https://github.com/docker/docker-ce',
  'Apache-2.0',
  'https://raw.githubusercontent.com/github/explore/main/topics/docker/docker.png'
),
(
  'Kubernetes',
  'kubernetes',
  'Container orchestration platform',
  'Kubernetes is an open-source system for automating deployment, scaling, and management of containerized applications.',
  'MIDDLEWARE',
  ARRAY['orchestration', 'containers', 'devops', 'scaling'],
  'https://kubernetes.io',
  'https://github.com/kubernetes/kubernetes',
  'Apache-2.0',
  'https://raw.githubusercontent.com/github/explore/main/topics/kubernetes/kubernetes.png'
),
(
  'Next.js',
  'nextjs',
  'React framework for production',
  'Next.js gives you the best developer experience with all the features you need for production: hybrid static & server rendering, TypeScript support, smart bundling, route pre-fetching, and more.',
  'FE',
  ARRAY['framework', 'ssr', 'ssg', 'react'],
  'https://nextjs.org',
  'https://github.com/vercel/next.js',
  'MIT',
  'https://raw.githubusercontent.com/github/explore/main/topics/nextjs/nextjs.png'
),
(
  'Express.js',
  'expressjs',
  'Fast, unopinionated, minimalist web framework for Node.js',
  'Express is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications.',
  'BE',
  ARRAY['framework', 'minimalist', 'routing', 'middleware'],
  'https://expressjs.com',
  'https://github.com/expressjs/express',
  'MIT',
  'https://raw.githubusercontent.com/github/explore/main/topics/express/express.png'
),
(
  'MongoDB',
  'mongodb',
  'Document database with scalability and flexibility',
  'MongoDB is a source-available cross-platform document-oriented database program. Classified as a NoSQL database program.',
  'DB',
  ARRAY['nosql', 'document', 'scalable', 'flexible-schema'],
  'https://www.mongodb.com',
  'https://github.com/mongodb/mongo',
  'SSPL-1.0',
  'https://raw.githubusercontent.com/github/explore/main/topics/mongodb/mongodb.png'
);

-- Insert sample versions
INSERT INTO software_versions (software_id, version, download_url, release_notes, release_date, is_latest, platform, file_size)
SELECT id, '18.2.0', 'https://nodejs.org/dist/v18.2.0/node-v18.2.0.tar.gz', 'Latest LTS release with performance improvements', '2024-01-15', true, 'Source', '45.2 MB' FROM software WHERE slug = 'nodejs'
UNION ALL
SELECT id, '18.1.0', 'https://nodejs.org/dist/v18.1.0/node-v18.1.0.tar.gz', 'Security updates and bug fixes', '2023-12-01', false, 'Source', '44.8 MB' FROM software WHERE slug = 'nodejs'
UNION ALL
SELECT id, '18.0.0', 'https://nodejs.org/dist/v18.0.0/node-v18.0.0.tar.gz', 'Major release with new features', '2023-10-25', false, 'Source', '44.5 MB' FROM software WHERE slug = 'nodejs'
UNION ALL
SELECT id, '18.2.0', 'https://github.com/facebook/react/archive/refs/tags/v18.2.0.tar.gz', 'React 18 with concurrent features', '2024-01-10', true, 'Source', '12.3 MB' FROM software WHERE slug = 'react'
UNION ALL
SELECT id, '18.1.0', 'https://github.com/facebook/react/archive/refs/tags/v18.1.0.tar.gz', 'Bug fixes and improvements', '2023-11-20', false, 'Source', '12.1 MB' FROM software WHERE slug = 'react'
UNION ALL
SELECT id, '3.4.0', 'https://github.com/vuejs/core/archive/refs/tags/v3.4.0.tar.gz', 'Vue 3.4 with performance improvements', '2024-01-05', true, 'Source', '8.7 MB' FROM software WHERE slug = 'vuejs'
UNION ALL
SELECT id, '3.3.0', 'https://github.com/vuejs/core/archive/refs/tags/v3.3.0.tar.gz', 'Composition API improvements', '2023-10-15', false, 'Source', '8.5 MB' FROM software WHERE slug = 'vuejs'
UNION ALL
SELECT id, '16.2', 'https://ftp.postgresql.org/pub/source/v16.2/postgresql-16.2.tar.gz', 'PostgreSQL 16.2 with bug fixes', '2024-02-08', true, 'Source', '28.4 MB' FROM software WHERE slug = 'postgresql'
UNION ALL
SELECT id, '16.1', 'https://ftp.postgresql.org/pub/source/v16.1/postgresql-16.1.tar.gz', 'Performance improvements', '2023-11-09', false, 'Source', '28.2 MB' FROM software WHERE slug = 'postgresql'
UNION ALL
SELECT id, '7.2.0', 'https://download.redis.io/releases/redis-7.2.0.tar.gz', 'Redis 7.2 with new features', '2024-01-20', true, 'Source', '6.8 MB' FROM software WHERE slug = 'redis'
UNION ALL
SELECT id, '7.0.0', 'https://download.redis.io/releases/redis-7.0.0.tar.gz', 'Major release with modules API', '2023-04-01', false, 'Source', '6.5 MB' FROM software WHERE slug = 'redis';