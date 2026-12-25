export type UserRole = 'super_admin' | 'dept_admin' | 'faculty' | 'staff';

export interface Department {
  id: string;
  name: string;
  code: string;
  slug: string;
  vision: string;
  mission: string;
  hod_name: string;
  hod_message: string;
  hod_photo_url?: string;
  banner_url?: string;
  is_active: boolean;
  sort_order: number;
  thrust_areas?: string[];
}

export interface Faculty {
  id: string;
  user_id?: string;
  department_id: string;
  name: string;
  designation: string;
  qualification: string;
  specialization: string;
  research_interests: string[];
  email: string;
  phone?: string;
  photo_url?: string;
  google_scholar_url?: string;
  scopus_url?: string;
  orcid_url?: string;
  irins_url?: string;
  bio?: string;
  experience_years?: number;
  is_active: boolean;
  created_at: string;
}

export interface Lab {
  id: string;
  department_id: string;
  name: string;
  location: string;
  room_number?: string;
  floor?: string;
  block?: string;
  software?: string[];
  incharge_faculty_id?: string;
  description: string;
  photo_url?: string;
}

export interface Equipment {
  id: string;
  name: string;
  model_make: string;
  specifications: string;
  department_id: string;
  department_ids?: string[];
  lab_id?: string;
  location: string;
  purchase_year?: number;
  cost?: string;
  status: 'available' | 'under_maintenance' | 'not_specified';
  usage_instructions?: string;
  booking_contact: string;
  photo_url?: string;
}

export interface ResearchCenter {
  id: string;
  department_id: string;
  name: string;
  established_year: number;
  focus_areas: string[];
  coordinator_id?: string;
  coordinator_name?: string;
}

export interface Project {
  id: string;
  title: string;
  department_id: string;
  principal_investigator_id?: string;
  principal_investigator_name: string;
  funding_agency: string;
  amount: string;
  status: 'ongoing' | 'completed' | 'sanctioned';
  start_year: number;
  end_year?: number;
  description: string;
}

export interface Publication {
  id: string;
  faculty_id?: string;
  faculty_name?: string;
  department_id: string;
  title: string;
  journal_name: string;
  issn_isbn?: string;
  year?: number;
  doi?: string;
  indexing: 'Scopus' | 'WoS' | 'UGC Care' | 'Peer Reviewed' | 'IEEE' | 'Not specified';
  document_type?: 'research_document';
  pdf_url?: string;
}

export interface Patent {
  id: string;
  faculty_id?: string;
  department_id: string;
  title: string;
  application_number: string;
  status: 'filed' | 'published' | 'granted';
  grant_year?: number;
  inventors: string[];
}

export interface MoU {
  id: string;
  organization_name: string;
  department_id: string;
  signed_date: string;
  validity_years: number;
  focus_area: string;
  document_url?: string;
}

export interface DegreeRecord {
  id: string;
  type: 'phd_awarded' | 'msc_awarded' | 'phd_enrollment' | 'fellowship';
  department_id: string;
  scholar_name: string;
  guide_name: string;
  title: string;
  year: number;
  status?: string;
}

export interface CommitteeMember {
  id: string;
  name: string;
  designation: string;
  role: string;
  order: number;
  bio?: string;
  photo_url?: string;
}

export interface NewsEvent {
  id: string;
  title: string;
  type: 'news' | 'event' | 'call_for_proposals' | 'circular';
  date: string;
  description: string;
  link_url?: string;
  is_featured: boolean;
}

export interface AuditLog {
  id: string;
  user_id: string;
  user_email: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'EXPORT' | 'IMPORT';
  table_name: string;
  record_id?: string;
  timestamp: string;
  details: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  department?: string;
  subject: string;
  message: string;
  timestamp: string;
  status: 'unread' | 'read' | 'replied';
}

export interface SiteSettings {
  institution_name: string;
  parent_trust: string;
  accreditation_text: string;
  address: string;
  phone: string;
  email: string;
  rd_dean_name: string;
  rd_dean_title?: string;
  rd_dean_message: string;
  rd_dean_photo_url?: string;
  campus_photo_url?: string;
  campus_wide_photo_url?: string;
}
