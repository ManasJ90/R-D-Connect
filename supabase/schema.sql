-- ========================================================================
-- KSSEM RESEARCH & DEVELOPMENT PORTAL - POSTGRESQL & SUPABASE SCHEMA
-- Institution: K. S. School of Engineering and Management (KSSEM, Bengaluru)
-- Affiliation: VTU Belagavi | Approved by AICTE | Accredited NAAC & NBA
-- ========================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USER ROLES
CREATE TYPE user_role_type AS ENUM ('super_admin', 'dept_admin', 'faculty', 'staff');

CREATE TABLE IF NOT EXISTS user_roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role user_role_type NOT NULL DEFAULT 'faculty',
  department_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. DEPARTMENTS
CREATE TABLE IF NOT EXISTS departments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE,
  vision TEXT,
  mission TEXT,
  hod_name VARCHAR(255),
  hod_message TEXT,
  hod_photo_url TEXT,
  banner_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. FACULTY
CREATE TABLE IF NOT EXISTS faculty (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  designation VARCHAR(150) NOT NULL,
  qualification VARCHAR(255),
  specialization VARCHAR(255),
  research_interests TEXT[],
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(50),
  photo_url TEXT,
  google_scholar_url TEXT,
  scopus_url TEXT,
  orcid_url TEXT,
  irins_url TEXT,
  bio TEXT,
  experience_years INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. LABS
CREATE TABLE IF NOT EXISTS labs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  incharge_faculty_id UUID REFERENCES faculty(id) ON DELETE SET NULL,
  description TEXT,
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. EQUIPMENT
CREATE TABLE IF NOT EXISTS equipment (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
  lab_id UUID REFERENCES labs(id) ON DELETE SET NULL,
  name VARCHAR(255) NOT NULL,
  model_make VARCHAR(255) NOT NULL,
  specifications TEXT,
  location VARCHAR(255),
  purchase_year INT,
  cost VARCHAR(100),
  status VARCHAR(50) DEFAULT 'available',
  usage_instructions TEXT,
  booking_contact VARCHAR(255) NOT NULL,
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. RESEARCH CENTERS
CREATE TABLE IF NOT EXISTS research_centers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  established_year INT,
  focus_areas TEXT[],
  coordinator_id UUID REFERENCES faculty(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. FUNDED PROJECTS
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
  principal_investigator_id UUID REFERENCES faculty(id) ON DELETE SET NULL,
  principal_investigator_name VARCHAR(255) NOT NULL,
  title TEXT NOT NULL,
  funding_agency VARCHAR(255) NOT NULL,
  amount VARCHAR(100) NOT NULL,
  status VARCHAR(50) DEFAULT 'ongoing',
  start_year INT,
  end_year INT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. PUBLICATIONS
CREATE TABLE IF NOT EXISTS publications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
  faculty_id UUID REFERENCES faculty(id) ON DELETE SET NULL,
  faculty_name VARCHAR(255),
  title TEXT NOT NULL,
  journal_name VARCHAR(255) NOT NULL,
  issn_isbn VARCHAR(100),
  year INT NOT NULL,
  doi VARCHAR(255),
  indexing VARCHAR(100) DEFAULT 'Scopus',
  pdf_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. PATENTS
CREATE TABLE IF NOT EXISTS patents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
  faculty_id UUID REFERENCES faculty(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  application_number VARCHAR(150) NOT NULL,
  status VARCHAR(50) DEFAULT 'filed',
  grant_year INT,
  inventors TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. MOUS
CREATE TABLE IF NOT EXISTS mous (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
  organization_name VARCHAR(255) NOT NULL,
  signed_date DATE NOT NULL,
  validity_years INT DEFAULT 3,
  focus_area TEXT,
  document_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. CONTACT MESSAGES
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  department VARCHAR(100),
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'unread',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. AUDIT LOGS
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id VARCHAR(255),
  user_email VARCHAR(255),
  action VARCHAR(50) NOT NULL,
  table_name VARCHAR(100) NOT NULL,
  record_id VARCHAR(255),
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  details TEXT
);

-- ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE faculty ENABLE ROW LEVEL SECURITY;
ALTER TABLE labs ENABLE ROW LEVEL SECURITY;
ALTER TABLE equipment ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE patents ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Public can read all active academic records
CREATE POLICY "Public Read Access on Departments" ON departments FOR SELECT USING (is_active = true);
CREATE POLICY "Public Read Access on Faculty" ON faculty FOR SELECT USING (is_active = true);
CREATE POLICY "Public Read Access on Equipment" ON equipment FOR SELECT USING (true);
CREATE POLICY "Public Read Access on Projects" ON projects FOR SELECT USING (true);
CREATE POLICY "Public Read Access on Publications" ON publications FOR SELECT USING (true);
CREATE POLICY "Public Read Access on Patents" ON patents FOR SELECT USING (true);
CREATE POLICY "Public Insert Access on Inquiries" ON contact_messages FOR INSERT WITH CHECK (true);
