import { INITIAL_FACULTY } from '@/lib/initial-faculty';
import { INITIAL_LABS, CSE_LABS, AIDS_LABS, CIVIL_LABS, ECE_LABS } from '@/lib/initial-labs';
import { CHEMISTRY_EQUIPMENT, A112_EQUIPMENT, MECHANICAL_EQUIPMENT } from '@/lib/initial-equipment';
import { applyFacultySpecialties, VASUDEV_RESEARCH_DOCUMENT } from '@/lib/faculty-specialties';
import { DEPARTMENT_HEADS, headPhoto } from '@/lib/department-heads';
import {
  Department,
  Faculty,
  Lab,
  Equipment,
  ResearchCenter,
  Project,
  Publication,
  Patent,
  MoU,
  ContactMessage,
  AuditLog,
  SiteSettings,
  NewsEvent
} from '@/types/database';

export const INITIAL_DEPARTMENTS: Department[] = [
  {
    id: 'dept-cse',
    name: 'Computer Science & Engineering',
    code: 'CSE',
    slug: 'cse',
    vision: 'To emerge as a center of excellence in Computer Science and Engineering education and high-impact computing research that addresses complex societal and industrial challenges.',
    mission: 'Provide holistic education through cutting-edge curricula, state-of-the-art laboratories, industry partnerships, and impactful interdisciplinary research publications.',
    hod_name: 'Dr. K. Venkataramana',
    hod_message: 'Welcome to the Department of CSE at KSSEM. Our department fosters innovation, research ethics, and experiential engineering. We encourage students and scholars to undertake funded research in generative AI, cloud computing, and cybersecurity.',
    hod_photo_url: '',
    banner_url: '',
    is_active: true,
    sort_order: 1,
    thrust_areas: ['Artificial Intelligence & Deep Learning', 'Cloud & Edge Computing', 'Cybersecurity & Blockchain', 'Data Science & Big Data Analytics']
  },
  {
    id: 'dept-aids',
    name: 'Artificial Intelligence & Data Science',
    code: 'AI&DS',
    slug: 'aids',
    vision: 'To nurture next-generation data scientists and AI researchers equipped with solid computational foundations and ethical perspectives.',
    mission: 'Empower students and researchers with cutting-edge analytical tools, machine learning pipelines, and industry-sponsored live datasets.',
    hod_name: 'Dr. S. Radhika',
    hod_message: 'AI & Data Science is redefining human enterprise. Our research group at KSSEM works closely with healthcare, robotics, and financial sectors to build scalable predictive intelligence.',
    hod_photo_url: '',
    banner_url: '',
    is_active: true,
    sort_order: 2,
    thrust_areas: ['Natural Language Processing & LLMs', 'Computer Vision & Medical Imaging', 'Autonomous Systems', 'Predictive Analytics']
  },
  {
    id: 'dept-csbs',
    name: 'Computer Science & Business Systems',
    code: 'CSBS',
    slug: 'csbs',
    vision: 'To pioneer the convergence of enterprise computing, business strategy, and technological leadership.',
    mission: 'Prepare agile engineers who understand deep enterprise architecture, agile management, and modern fintech innovation.',
    hod_name: 'Dr. B. R. Naveen',
    hod_message: 'The CSBS department uniquely bridges computer technology and modern commerce. Our research initiatives address business workflow automation, ERP systems, and supply chain analytics.',
    hod_photo_url: '',
    banner_url: '',
    is_active: true,
    sort_order: 3,
    thrust_areas: ['Enterprise Computing', 'FinTech & Algorithmic Trading', 'Business Process Automation', 'Digital Governance']
  },
  {
    id: 'dept-civil',
    name: 'Civil Engineering',
    code: 'Civil',
    slug: 'civil',
    vision: 'To develop visionary civil and structural engineers dedicated to sustainable smart infrastructure and ecological resilience.',
    mission: 'Foster experimental research in advanced concrete technology, geo-technical investigations, water resource management, and GIS applications.',
    hod_name: 'Dr. C. Vasudev',
    hod_message: 'Civil engineering shapes civilizations. At KSSEM, we have state-of-the-art testing equipment for self-compacting concrete, soil mechanics, and structural health monitoring.',
    hod_photo_url: '',
    banner_url: '',
    is_active: true,
    sort_order: 4,
    thrust_areas: ['Sustainable Concrete & Geopolymer', 'Structural Health Monitoring', 'GIS & Remote Sensing', 'Water Resource & Hydrology']
  },
  {
    id: 'dept-mech',
    name: 'Mechanical Engineering',
    code: 'Mechanical',
    slug: 'mechanical',
    vision: 'To achieve academic and research distinction in design, thermal sciences, smart manufacturing, and composite materials.',
    mission: 'Bridge classroom learning with industry automation through CAD/CAM centers, additive manufacturing, and robotics prototyping.',
    hod_name: 'Dr. Balaji K.',
    hod_message: 'The Department of Mechanical Engineering drives active research in hybrid composites, solar thermal systems, and CNC machining. We welcome research collaborations with automotive and aerospace hubs.',
    hod_photo_url: '',
    banner_url: '',
    is_active: true,
    sort_order: 5,
    thrust_areas: ['Composite Materials & Tribology', 'Thermal Energy Storage', 'Additive Manufacturing (3D Printing)', 'Robotics & Mechatronics']
  },
  {
    id: 'dept-ece',
    name: 'Electronics & Communication Engineering',
    code: 'ECE',
    slug: 'ece',
    vision: 'To be a premier destination for hardware design, communication systems, and microelectronics research.',
    mission: 'Provide modern laboratories for VLSI design, IoT sensor systems, antenna design, and embedded signal processing.',
    hod_name: 'Dr. P. Girish',
    hod_message: 'Our ECE faculty and students consistently publish in IEEE and Scopus journals. Our advanced lab infrastructure supports rapid prototyping in semiconductor design and 5G communication.',
    hod_photo_url: '',
    banner_url: '',
    is_active: true,
    sort_order: 6,
    thrust_areas: ['VLSI Design & Semiconductor Devices', '5G / 6G Wireless Communication', 'Embedded IoT Systems', 'Biomedical Signal Processing']
  },
  {
    id: 'dept-applied-science',
    name: 'Applied Science',
    code: 'AS',
    slug: 'applied-science',
    vision: 'Support foundational science education and interdisciplinary research in engineering.',
    mission: 'Connect applied mathematics, science and engineering through teaching and research.',
    hod_name: 'Not yet specified',
    hod_message: '',
    is_active: true,
    sort_order: 7,
    thrust_areas: []
  },
  ...([
    ['chemistry', 'Chemistry', 'CHEM', 8],
    ['physics', 'Physics', 'PHY', 9],
  ] as const).map(([slug, name, code, order]): Department => ({
    id: `dept-${slug}`, slug, name, code, sort_order: order, is_active: true,
    vision: `Support teaching and research in ${name} for engineering education.`,
    mission: `Connect foundational ${name} concepts with practical engineering applications.`,
    hod_name: '', hod_message: '', thrust_areas: [],
  }))
];

function applyDepartmentHeads(departments: Department[]): Department[] {
  return departments.map(dept => {
    const head = DEPARTMENT_HEADS.find(h => h.department === dept.slug);
    if (!head) return dept;
    return {
      ...dept,
      hod_name: head.name,
      hod_photo_url: headPhoto(head.slug),
      hod_message: dept.hod_name === head.name ? dept.hod_message : '',
    };
  });
}

INITIAL_DEPARTMENTS.splice(0, INITIAL_DEPARTMENTS.length, ...applyDepartmentHeads(INITIAL_DEPARTMENTS));

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  institution_name: 'K. S. School of Engineering and Management',
  parent_trust: 'Kammavari Sangham (R) 1952, K. S. Group of Institutions',
  accreditation_text: 'Affiliated to VTU Belagavi, Approved by AICTE New Delhi, Accredited by NAAC & NBA (CSE, ECE, ME, CV)',
  address: '#15, Mallasandra, Off Kanakapura Road, Bengaluru - 560109, Karnataka, India',
  phone: '+91-96060 64188, +91-99007 10055',
  email: 'principal@kssem.edu.in',
  rd_dean_name: 'Dr. K. Rama Narasimha',
  rd_dean_title: 'Principal & Director, KSSEM | Convener, R&D Cell',
  rd_dean_message: 'Research and Development is the cornerstone of intellectual growth and nation-building at KSSEM. Our R&D Cell empowers faculty and students with seed funding, research centers, industry MoUs, and patent filing support to transform visionary ideas into impactful societal solutions.',
  rd_dean_photo_url: '',
  campus_photo_url: '/images/kssem-campus-building.jpg',
  campus_wide_photo_url: '/images/kssem-campus-wide.jpg'
};

export const INITIAL_NEWS_EVENTS: NewsEvent[] = [
  {
    id: 'news-1',
    title: 'Call for Proposals: KSSEM Seed Money Grants for Faculty Research 2026-27',
    type: 'call_for_proposals',
    date: '2026-11-05',
    description: 'Faculty members are invited to submit interdisciplinary research proposals for the institutional seed grant scheme up to ₹2.0 Lakhs per sanctioned project.',
    is_featured: true
  },
  {
    id: 'news-2',
    title: 'VTU Research Center Annual Progress Reviews & Scholar Presentations',
    type: 'event',
    date: '2026-11-20',
    description: 'Annual progress review meeting for all registered Ph.D. scholars under KSSEM VTU recognized research centers.',
    is_featured: true
  },
  {
    id: 'news-3',
    title: 'Special Lecture on IPR, Patent Filing and Technology Commercialization',
    type: 'news',
    date: '2026-10-28',
    description: 'Expert session conducted in association with National Intellectual Property Awareness Mission (NIPAM).',
    is_featured: false
  }
];

const STORAGE_KEYS = {
  DEPARTMENTS: 'kssem_departments_v1',
  FACULTY: 'kssem_faculty_v1',
  LABS: 'kssem_labs_v1',
  EQUIPMENT: 'kssem_equipment_v1',
  RESEARCH_CENTERS: 'kssem_centers_v1',
  PROJECTS: 'kssem_projects_v1',
  PUBLICATIONS: 'kssem_publications_v1',
  PATENTS: 'kssem_patents_v1',
  MOUS: 'kssem_mous_v1',
  MESSAGES: 'kssem_contact_messages_v1',
  AUDIT_LOGS: 'kssem_audit_logs_v1',
  SETTINGS: 'kssem_settings_v1',
  NEWS: 'kssem_news_v1',
};

// Safe storage access
function getItem<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch (e) {
    console.error(`Error reading ${key} from storage:`, e);
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error writing ${key} to storage:`, e);
  }
}

// Storage API
export const StorageService = {
  // Departments
  getDepartments: (): Department[] => {
    const deps = getItem<Department[]>(STORAGE_KEYS.DEPARTMENTS, INITIAL_DEPARTMENTS);
    if (typeof window !== 'undefined' && !getItem('kssem_department_heads_v2', false)) {
      const updated = applyDepartmentHeads(deps);
      for (const seed of INITIAL_DEPARTMENTS.filter(d => d.slug === 'chemistry' || d.slug === 'physics')) {
        if (!updated.some(d => d.id === seed.id || d.slug === seed.slug)) updated.push(seed);
      }
      deps.splice(0, deps.length, ...updated);
      setItem(STORAGE_KEYS.DEPARTMENTS, deps);
      setItem('kssem_department_heads_v2', true);
    }
    if (typeof window !== 'undefined' && !getItem('kssem_applied_science_added_v1', false)) {
      if (!deps.some(d => d.id === 'dept-applied-science' || d.slug.toLowerCase() === 'applied-science')) {
        deps.push(INITIAL_DEPARTMENTS.find(d => d.id === 'dept-applied-science')!);
      }
      setItem(STORAGE_KEYS.DEPARTMENTS, deps);
      setItem('kssem_applied_science_added_v1', true);
    }
    if (!deps || deps.length === 0) {
      setItem(STORAGE_KEYS.DEPARTMENTS, INITIAL_DEPARTMENTS);
      return INITIAL_DEPARTMENTS;
    }
    return deps;
  },

  getDepartmentBySlug: (slug: string): Department | undefined => {
    const deps = StorageService.getDepartments();
    return deps.find((d) => d.slug.toLowerCase() === slug.toLowerCase() || d.code.toLowerCase() === slug.toLowerCase());
  },

  saveDepartment: (dept: Department): void => {
    const deps = StorageService.getDepartments();
    const idx = deps.findIndex((d) => d.id === dept.id);
    if (idx >= 0) {
      deps[idx] = dept;
    } else {
      deps.push(dept);
    }
    setItem(STORAGE_KEYS.DEPARTMENTS, deps);
    StorageService.logAudit('ADMIN', 'UPDATE', 'departments', dept.id, `Saved department ${dept.name}`);
  },

  deleteDepartment: (id: string): void => {
    const deps = StorageService.getDepartments().filter((d) => d.id !== id);
    setItem(STORAGE_KEYS.DEPARTMENTS, deps);
    StorageService.logAudit('ADMIN', 'DELETE', 'departments', id, 'Deleted department');
  },

  // Add the supplied profiles once while preserving existing records and later deletions.
  getFaculty: (): Faculty[] => {
    const list = getItem<Faculty[]>(STORAGE_KEYS.FACULTY, []);
    if (typeof window !== 'undefined' && !getItem('kssem_supplied_faculty_added_v1', false)) {
      const normalizeName = (name: string) => name.toLowerCase().replace(/^(dr|mr|mrs|ms|prof)[. ]+/, '').replace(/[^a-z0-9]/g, '');
      for (const faculty of INITIAL_FACULTY) {
        if (!list.some(f => f.id === faculty.id || normalizeName(f.name) === normalizeName(faculty.name))) {
          list.push(faculty);
        }
      }
      setItem(STORAGE_KEYS.FACULTY, list);
      setItem('kssem_supplied_faculty_added_v1', true);
    }
    if (typeof window !== 'undefined' && !getItem('kssem_department_faculty_v2', false)) {
      const normalizeName = (name: string) => name.toLowerCase().replace(/^(dr|mr|mrs|ms|prof)[. ]+/, '').replace(/[^a-z0-9]/g, '');
      for (const seed of INITIAL_FACULTY.filter(f => f.department_id)) {
        const index = list.findIndex(f => f.id === seed.id || normalizeName(f.name) === normalizeName(seed.name));
        if (index < 0) list.push(seed);
        else list[index] = { ...list[index], name: seed.name, designation: seed.designation,
          qualification: seed.qualification, department_id: seed.department_id,
          photo_url: seed.photo_url || list[index].photo_url };
      }
      setItem(STORAGE_KEYS.FACULTY, list);
      setItem('kssem_department_faculty_v2', true);
    }
    if (typeof window !== 'undefined' && !getItem('kssem_faculty_specialties_v1', false)) {
      const updated = list.map(applyFacultySpecialties);
      setItem(STORAGE_KEYS.FACULTY, updated);
      setItem('kssem_faculty_specialties_v1', true);
      return updated;
    }
    return list;
  },

  getFacultyById: (id: string): Faculty | undefined => {
    return StorageService.getFaculty().find((f) => f.id === id);
  },

  saveFaculty: (faculty: Faculty): void => {
    const list = StorageService.getFaculty();
    const idx = list.findIndex((f) => f.id === faculty.id);
    if (idx >= 0) {
      list[idx] = faculty;
    } else {
      list.push(faculty);
    }
    setItem(STORAGE_KEYS.FACULTY, list);
    StorageService.logAudit('ADMIN', 'UPDATE', 'faculty', faculty.id, `Saved faculty ${faculty.name}`);
  },

  deleteFaculty: (id: string): void => {
    const list = StorageService.getFaculty().filter((f) => f.id !== id);
    setItem(STORAGE_KEYS.FACULTY, list);
    StorageService.logAudit('ADMIN', 'DELETE', 'faculty', id, 'Deleted faculty');
  },

  // Labs
  getLabs: (): Lab[] => {
    const labs = getItem<Lab[]>(STORAGE_KEYS.LABS, []);
    if (typeof window !== 'undefined' && !getItem('kssem_csbs_labs_added_v1', false)) {
      for (const seed of INITIAL_LABS) {
        if (!labs.some(lab => lab.id === seed.id)) labs.push(seed);
      }
      setItem(STORAGE_KEYS.LABS, labs);
      setItem('kssem_csbs_labs_added_v1', true);
    }
    if (typeof window !== 'undefined' && !getItem('kssem_cse_labs_added_v1', false)) {
      for (const seed of CSE_LABS) {
        if (!labs.some(lab => lab.id === seed.id)) labs.push(seed);
      }
      setItem(STORAGE_KEYS.LABS, labs);
      setItem('kssem_cse_labs_added_v1', true);
    }
    if (typeof window !== 'undefined' && !getItem('kssem_aids_labs_added_v1', false)) {
      for (const seed of AIDS_LABS) {
        if (!labs.some(lab => lab.id === seed.id)) labs.push(seed);
      }
      setItem(STORAGE_KEYS.LABS, labs);
      setItem('kssem_aids_labs_added_v1', true);
    }
    if (typeof window !== 'undefined' && !getItem('kssem_civil_labs_added_v1', false)) {
      for (const seed of CIVIL_LABS) {
        if (!labs.some(lab => lab.id === seed.id)) labs.push(seed);
      }
      setItem(STORAGE_KEYS.LABS, labs);
      setItem('kssem_civil_labs_added_v1', true);
    }
    if (typeof window !== 'undefined' && !getItem('kssem_ece_labs_added_v1', false)) {
      for (const seed of ECE_LABS) {
        if (!labs.some(lab => lab.id === seed.id)) labs.push(seed);
      }
      setItem(STORAGE_KEYS.LABS, labs);
      setItem('kssem_ece_labs_added_v1', true);
    }
    return labs;
  },

  saveLab: (lab: Lab): void => {
    const list = StorageService.getLabs();
    const idx = list.findIndex((l) => l.id === lab.id);
    if (idx >= 0) list[idx] = lab;
    else list.push(lab);
    setItem(STORAGE_KEYS.LABS, list);
  },

  deleteLab: (id: string): void => {
    const list = StorageService.getLabs().filter((l) => l.id !== id);
    setItem(STORAGE_KEYS.LABS, list);
  },

  // Equipment - Starts ZERO
  getEquipment: (): Equipment[] => {
    const equipment = getItem<Equipment[]>(STORAGE_KEYS.EQUIPMENT, []);
    if (typeof window !== 'undefined' && !getItem('kssem_chemistry_equipment_added_v1', false)) {
      for (const seed of CHEMISTRY_EQUIPMENT) {
        if (!equipment.some(item => item.id === seed.id)) equipment.push(seed);
      }
      setItem(STORAGE_KEYS.EQUIPMENT, equipment);
      setItem('kssem_chemistry_equipment_added_v1', true);
    }
    if (typeof window !== 'undefined' && !getItem('kssem_a112_equipment_added_v1', false)) {
      for (const seed of A112_EQUIPMENT) {
        if (!equipment.some(item => item.id === seed.id)) equipment.push(seed);
      }
      setItem(STORAGE_KEYS.EQUIPMENT, equipment);
      setItem('kssem_a112_equipment_added_v1', true);
    }
    if (typeof window !== 'undefined' && !getItem('kssem_mechanical_equipment_added_v1', false)) {
      for (const seed of MECHANICAL_EQUIPMENT) {
        if (!equipment.some(item => item.id === seed.id)) equipment.push(seed);
      }
      setItem(STORAGE_KEYS.EQUIPMENT, equipment);
      setItem('kssem_mechanical_equipment_added_v1', true);
    }
    return equipment;
  },

  getEquipmentById: (id: string): Equipment | undefined => {
    return StorageService.getEquipment().find((e) => e.id === id);
  },

  saveEquipment: (equip: Equipment): void => {
    const list = StorageService.getEquipment();
    const idx = list.findIndex((e) => e.id === equip.id);
    if (idx >= 0) list[idx] = equip;
    else list.push(equip);
    setItem(STORAGE_KEYS.EQUIPMENT, list);
    StorageService.logAudit('ADMIN', 'UPDATE', 'equipment', equip.id, `Saved equipment ${equip.name}`);
  },

  deleteEquipment: (id: string): void => {
    const list = StorageService.getEquipment().filter((e) => e.id !== id);
    setItem(STORAGE_KEYS.EQUIPMENT, list);
    StorageService.logAudit('ADMIN', 'DELETE', 'equipment', id, 'Deleted equipment');
  },

  // Research Centers
  getResearchCenters: (): ResearchCenter[] => {
    return getItem<ResearchCenter[]>(STORAGE_KEYS.RESEARCH_CENTERS, []);
  },

  saveResearchCenter: (rc: ResearchCenter): void => {
    const list = StorageService.getResearchCenters();
    const idx = list.findIndex((r) => r.id === rc.id);
    if (idx >= 0) list[idx] = rc;
    else list.push(rc);
    setItem(STORAGE_KEYS.RESEARCH_CENTERS, list);
  },

  // Projects - Starts ZERO
  getProjects: (): Project[] => {
    return getItem<Project[]>(STORAGE_KEYS.PROJECTS, []);
  },

  saveProject: (project: Project): void => {
    const list = StorageService.getProjects();
    const idx = list.findIndex((p) => p.id === project.id);
    if (idx >= 0) list[idx] = project;
    else list.push(project);
    setItem(STORAGE_KEYS.PROJECTS, list);
    StorageService.logAudit('ADMIN', 'UPDATE', 'projects', project.id, `Saved project ${project.title}`);
  },

  deleteProject: (id: string): void => {
    const list = StorageService.getProjects().filter((p) => p.id !== id);
    setItem(STORAGE_KEYS.PROJECTS, list);
  },

  // Publications - Starts ZERO
  getPublications: (): Publication[] => {
    const publications = getItem<Publication[]>(STORAGE_KEYS.PUBLICATIONS, []);
    if (typeof window !== 'undefined' && !getItem('kssem_research_document_added_v1', false)) {
      if (!publications.some(p => p.id === VASUDEV_RESEARCH_DOCUMENT.id)) publications.push(VASUDEV_RESEARCH_DOCUMENT);
      setItem(STORAGE_KEYS.PUBLICATIONS, publications);
      setItem('kssem_research_document_added_v1', true);
    }
    return publications;
  },

  savePublication: (pub: Publication): void => {
    const list = StorageService.getPublications();
    const idx = list.findIndex((p) => p.id === pub.id);
    if (idx >= 0) list[idx] = pub;
    else list.push(pub);
    setItem(STORAGE_KEYS.PUBLICATIONS, list);
    StorageService.logAudit('ADMIN', 'UPDATE', 'publications', pub.id, `Saved publication: ${pub.title}`);
  },

  deletePublication: (id: string): void => {
    const list = StorageService.getPublications().filter((p) => p.id !== id);
    setItem(STORAGE_KEYS.PUBLICATIONS, list);
  },

  // Patents - Starts ZERO
  getPatents: (): Patent[] => {
    return getItem<Patent[]>(STORAGE_KEYS.PATENTS, []);
  },

  savePatent: (pat: Patent): void => {
    const list = StorageService.getPatents();
    const idx = list.findIndex((p) => p.id === pat.id);
    if (idx >= 0) list[idx] = pat;
    else list.push(pat);
    setItem(STORAGE_KEYS.PATENTS, list);
  },

  // MoUs - Starts ZERO
  getMoUs: (): MoU[] => {
    return getItem<MoU[]>(STORAGE_KEYS.MOUS, []);
  },

  saveMoU: (mou: MoU): void => {
    const list = StorageService.getMoUs();
    const idx = list.findIndex((m) => m.id === mou.id);
    if (idx >= 0) list[idx] = mou;
    else list.push(mou);
    setItem(STORAGE_KEYS.MOUS, list);
  },

  // Contact messages
  getContactMessages: (): ContactMessage[] => {
    return getItem<ContactMessage[]>(STORAGE_KEYS.MESSAGES, []);
  },

  addContactMessage: (msg: Omit<ContactMessage, 'id' | 'timestamp' | 'status'>): ContactMessage => {
    const list = StorageService.getContactMessages();
    const newMessage: ContactMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      timestamp: new Date().toISOString(),
      status: 'unread'
    };
    list.unshift(newMessage);
    setItem(STORAGE_KEYS.MESSAGES, list);
    return newMessage;
  },

  updateMessageStatus: (id: string, status: 'read' | 'unread' | 'replied'): void => {
    const list = StorageService.getContactMessages();
    const idx = list.findIndex((m) => m.id === id);
    if (idx >= 0) {
      list[idx].status = status;
      setItem(STORAGE_KEYS.MESSAGES, list);
    }
  },

  // News & Events
  getNewsEvents: (): NewsEvent[] => {
    return getItem<NewsEvent[]>(STORAGE_KEYS.NEWS, INITIAL_NEWS_EVENTS);
  },

  // Audit Logs
  getAuditLogs: (): AuditLog[] => {
    return getItem<AuditLog[]>(STORAGE_KEYS.AUDIT_LOGS, [
      {
        id: 'audit-init',
        user_id: 'sys-admin',
        user_email: 'admin@kssem.edu.in',
        action: 'CREATE',
        table_name: 'departments',
        record_id: 'dept-initial',
        timestamp: new Date().toISOString(),
        details: 'Initial system seeding: 7 core departments registered.'
      }
    ]);
  },

  logAudit: (user: string, action: AuditLog['action'], table: string, recordId: string, details: string): void => {
    const logs = StorageService.getAuditLogs();
    logs.unshift({
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      user_id: user,
      user_email: `${user.toLowerCase()}@kssem.edu.in`,
      action,
      table_name: table,
      record_id: recordId,
      timestamp: new Date().toISOString(),
      details
    });
    setItem(STORAGE_KEYS.AUDIT_LOGS, logs.slice(0, 100)); // Keep latest 100
  },

  // Settings
  getSiteSettings: (): SiteSettings => {
    const current = getItem<SiteSettings>(STORAGE_KEYS.SETTINGS, INITIAL_SITE_SETTINGS);
    if (!current.campus_photo_url) current.campus_photo_url = '/images/kssem-campus-building.jpg';
    if (!current.campus_wide_photo_url) current.campus_wide_photo_url = '/images/kssem-campus-wide.jpg';
    return current;
  },

  saveSiteSettings: (settings: SiteSettings): void => {
    setItem(STORAGE_KEYS.SETTINGS, settings);
    StorageService.logAudit('ADMIN', 'UPDATE', 'site_settings', 'global', 'Updated institutional site settings');
  },

  // Sample data seeder (for easy test drive)
  seedSampleContent: (): void => {
    const sampleFaculty: Faculty[] = [
      {
        id: 'fac-1',
        department_id: 'dept-cse',
        name: 'Dr. Venkataramana K.',
        designation: 'Professor & Head',
        qualification: 'Ph.D. in Computer Science (VTU), M.Tech (NITK)',
        specialization: 'Distributed Systems & Cloud Security',
        research_interests: ['Cloud Virtualization', 'Blockchain for Healthcare', 'Federated Learning'],
        email: 'hod.cse@kssem.edu.in',
        phone: '+91 98801 23456',
        google_scholar_url: 'https://scholar.google.com',
        scopus_url: 'https://www.scopus.com',
        orcid_url: 'https://orcid.org',
        irins_url: 'https://kssem.irins.org',
        bio: 'Over 22 years of academic and industrial research leadership. Principal Investigator for 2 VGST-funded infrastructure grants.',
        experience_years: 22,
        is_active: true,
        created_at: new Date().toISOString()
      },
      {
        id: 'fac-2',
        department_id: 'dept-aids',
        name: 'Dr. S. Radhika',
        designation: 'Associate Professor & HOD',
        qualification: 'Ph.D. in Machine Learning (IISc Alum Collaborator)',
        specialization: 'Deep Learning & Medical Image Processing',
        research_interests: ['Convolutional Neural Networks', 'Tumor Segmentation', 'Computer Vision'],
        email: 'radhika.s@kssem.edu.in',
        phone: '+91 98450 67890',
        google_scholar_url: 'https://scholar.google.com',
        scopus_url: 'https://www.scopus.com',
        orcid_url: 'https://orcid.org',
        irins_url: 'https://kssem.irins.org',
        bio: 'Published 35+ Scopus-indexed papers. Active mentor for deep learning research scholars.',
        experience_years: 16,
        is_active: true,
        created_at: new Date().toISOString()
      },
      {
        id: 'fac-3',
        department_id: 'dept-ece',
        name: 'Dr. Girish P.',
        designation: 'Professor & Head',
        qualification: 'Ph.D. in Microelectronics & VLSI',
        specialization: 'Low Power VLSI, RF Antenna Design',
        research_interests: ['FinFET Design', 'Wearable Antennas', '5G MIMO Systems'],
        email: 'hod.ece@kssem.edu.in',
        phone: '+91 94480 11223',
        google_scholar_url: 'https://scholar.google.com',
        scopus_url: 'https://www.scopus.com',
        orcid_url: 'https://orcid.org',
        irins_url: 'https://kssem.irins.org',
        bio: 'Consultant for VLSI system design and IoT wireless sensor networks.',
        experience_years: 20,
        is_active: true,
        created_at: new Date().toISOString()
      }
    ];

    const sampleEquipment: Equipment[] = [
      {
        id: 'eq-1',
        name: 'Universal Testing Machine (UTM) 1000 kN',
        model_make: 'FIE / TUE-C-1000',
        specifications: 'Servo hydraulic 1000 kN capacity, digital load & extensometer readout with computerized stress-strain plotting.',
        department_id: 'dept-civil',
        location: 'Heavy Structures & Concrete Laboratory (Ground Floor)',
        purchase_year: 2021,
        cost: '₹14,50,000',
        status: 'available',
        usage_instructions: 'Requires prior slot booking 48 hours in advance. Testing strictly in presence of authorized Lab Instructor.',
        booking_contact: 'lab.civil@kssem.edu.in | Ext. 402'
      },
      {
        id: 'eq-2',
        name: 'High Performance AI & GPU Cluster',
        model_make: 'Dell PowerEdge R750xa with 4x NVIDIA RTX A6000 48GB',
        specifications: '192GB ECC RAM, Dual Intel Xeon Platinum 8358, 10TB NVMe Scratch Array, CUDA 12.2 environment.',
        department_id: 'dept-cse',
        location: 'Advanced Computing & Data Science Center (3rd Floor)',
        purchase_year: 2023,
        cost: '₹22,00,000',
        status: 'available',
        usage_instructions: 'SSH access granted through department R&D coordinator with Slurm scheduler queue allocation.',
        booking_contact: 'gpu.admin@kssem.edu.in'
      },
      {
        id: 'eq-3',
        name: 'Vector Network Analyzer (9 kHz to 14 GHz)',
        model_make: 'Rohde & Schwarz ZND 14',
        specifications: 'Two-port bidirectional network analyzer, dynamic range > 120 dB, frequency resolution 1 Hz.',
        department_id: 'dept-ece',
        location: 'RF & Microwave Research Lab (2nd Floor)',
        purchase_year: 2022,
        cost: '₹18,00,000',
        status: 'available',
        usage_instructions: 'Calibration kit handling training mandatory before independent operation.',
        booking_contact: 'rf.lab@kssem.edu.in'
      }
    ];

    const sampleProjects: Project[] = [
      {
        id: 'proj-1',
        title: 'Development of AI-assisted Autonomous Micro-grid Stability Controller',
        department_id: 'dept-cse',
        principal_investigator_name: 'Dr. Venkataramana K.',
        funding_agency: 'VGST - Vision Group on Science and Technology, Govt of Karnataka',
        amount: '₹20,00,000',
        status: 'ongoing',
        start_year: 2024,
        end_year: 2026,
        description: 'Design and hardware implementation of reinforcement learning algorithms to maintain frequency and voltage stability under fluctuating renewable input.'
      },
      {
        id: 'proj-2',
        title: 'Eco-Friendly Geopolymer Concrete Utilizing Industrial Slag & Agro-Ash',
        department_id: 'dept-civil',
        principal_investigator_name: 'Dr. C. Vasudev',
        funding_agency: 'AICTE Research Promotion Scheme (RPS)',
        amount: '₹12,50,000',
        status: 'ongoing',
        start_year: 2023,
        end_year: 2025,
        description: 'Comprehensive investigation into compressive durability, carbon footprint mitigation, and tensile parameters for sustainable low-carbon construction.'
      }
    ];

    const samplePubs: Publication[] = [
      {
        id: 'pub-1',
        department_id: 'dept-cse',
        faculty_name: 'Dr. Venkataramana K.',
        title: 'Zero-Trust Secure Microservices Architecture for Distributed Health Records using Hyperledger Fabric',
        journal_name: 'IEEE Transactions on Services Computing',
        year: 2025,
        doi: '10.1109/TSC.2025.1092834',
        indexing: 'Scopus',
        pdf_url: '#'
      },
      {
        id: 'pub-2',
        department_id: 'dept-aids',
        faculty_name: 'Dr. S. Radhika',
        title: 'Multi-Scale Attention UNet for Early Stage Pulmonary Nodule Segmentation in Low-Dose CT Scans',
        journal_name: 'Computers in Biology and Medicine (Elsevier)',
        year: 2024,
        doi: '10.1016/j.compbiomed.2024.108421',
        indexing: 'Scopus',
        pdf_url: '#'
      }
    ];

    const samplePatents: Patent[] = [
      {
        id: 'pat-1',
        department_id: 'dept-ece',
        title: 'A Compact Reconfigurable Dual-Band Metamaterial Antenna for Wearable Health Monitoring Devices',
        application_number: '202441058291 A',
        status: 'published',
        grant_year: 2024,
        inventors: ['Dr. Girish P.', 'Prof. Anitha M.', 'KSSEM Innovation Cell']
      }
    ];

    const sampleMoUs: MoU[] = [
      {
        id: 'mou-1',
        organization_name: 'Infosys Springboard & AI CoE',
        department_id: 'dept-cse',
        signed_date: '2024-03-15',
        validity_years: 3,
        focus_area: 'Faculty Development Programs, Cloud Computing Curriculum, Student Internships & Hackathons'
      },
      {
        id: 'mou-2',
        organization_name: 'Texas Instruments University Program',
        department_id: 'dept-ece',
        signed_date: '2023-09-10',
        validity_years: 5,
        focus_area: 'IoT & Embedded Systems Lab Setup, MSP430 MCU Kits, and Annual Hardware Innovation Challenges'
      }
    ];

    const sampleLabs: Lab[] = [
      {
        id: 'lab-1',
        department_id: 'dept-cse',
        name: 'Advanced Cloud Computing & Data Science Lab',
        location: 'Room 304, Academic Block A',
        description: 'Equipped with 60 high-performance workstations connected to Gigabit LAN with CentOS and Ubuntu servers for Big Data and AI workloads.',
        photo_url: ''
      },
      {
        id: 'lab-2',
        department_id: 'dept-civil',
        name: 'Concrete & Highway Materials Testing Lab',
        location: 'Ground Floor, Civil Engineering Annexe',
        description: 'Houses 1000kN UTM, Los Angeles Abrasion testing machine, Ductility apparatus, and compaction testing rigs.',
        photo_url: ''
      }
    ];

    const sampleCenters: ResearchCenter[] = [
      {
        id: 'center-1',
        department_id: 'dept-cse',
        name: 'VTU Recognized Research Center in Computer Science & Engineering',
        established_year: 2014,
        focus_areas: ['Distributed Computing', 'Machine Learning', 'Network Security'],
        coordinator_name: 'Dr. Venkataramana K.'
      },
      {
        id: 'center-2',
        department_id: 'dept-civil',
        name: 'VTU Recognized Research Center in Civil Engineering',
        established_year: 2015,
        focus_areas: ['Structural Engineering', 'Geotechnical Studies', 'Alternative Building Materials'],
        coordinator_name: 'Dr. C. Vasudev'
      }
    ];

    setItem(STORAGE_KEYS.FACULTY, sampleFaculty);
    setItem(STORAGE_KEYS.EQUIPMENT, sampleEquipment);
    setItem(STORAGE_KEYS.PROJECTS, sampleProjects);
    setItem(STORAGE_KEYS.PUBLICATIONS, samplePubs);
    setItem(STORAGE_KEYS.PATENTS, samplePatents);
    setItem(STORAGE_KEYS.MOUS, sampleMoUs);
    setItem(STORAGE_KEYS.LABS, sampleLabs);
    setItem(STORAGE_KEYS.RESEARCH_CENTERS, sampleCenters);
    StorageService.logAudit('ADMIN', 'IMPORT', 'all', 'bulk', 'Loaded sample demonstration content across all collections.');
  },

  // Reset to initial blank content state
  resetToBlankState: (): void => {
    setItem(STORAGE_KEYS.DEPARTMENTS, INITIAL_DEPARTMENTS);
    setItem(STORAGE_KEYS.FACULTY, []);
    setItem(STORAGE_KEYS.EQUIPMENT, []);
    setItem(STORAGE_KEYS.PROJECTS, []);
    setItem(STORAGE_KEYS.PUBLICATIONS, []);
    setItem(STORAGE_KEYS.PATENTS, []);
    setItem(STORAGE_KEYS.MOUS, []);
    setItem(STORAGE_KEYS.LABS, []);
    setItem(STORAGE_KEYS.RESEARCH_CENTERS, []);
    setItem(STORAGE_KEYS.MESSAGES, []);
    StorageService.logAudit('ADMIN', 'DELETE', 'all', 'reset', 'Reset portal database to initial zero-mock production state.');
  }
};
