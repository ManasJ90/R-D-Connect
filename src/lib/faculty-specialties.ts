import { Faculty, Publication } from '@/types/database';

const specialties: Record<string, string[]> = {
  'faculty-swarna-s': ['Renewable Energy', 'Biodiesel', 'Nanomaterials', 'Green Chemistry', 'Materials Science'],
  'faculty-radha-h-r': ['Corrosion Science'],
  'faculty-anitha-r': ['Biochemistry', 'Nanoscience'],
};

export function applyFacultySpecialties(faculty: Faculty): Faculty {
  const tags = specialties[faculty.id];
  if (!tags) return faculty;
  return {
    ...faculty,
    specialization: faculty.specialization || tags.join(', '),
    research_interests: Array.from(new Set([...(faculty.research_interests || []), ...tags])),
  };
}

export const VASUDEV_RESEARCH_DOCUMENT: Publication = {
  id: 'doc-vasudev-peristaltic-flows',
  faculty_id: 'faculty-c-vasudev',
  faculty_name: 'Dr. C Vasudev',
  department_id: 'dept-applied-science',
  title: 'Mathematical modeling of Peristaltic Flows through Porous Medium with Heat Transfer',
  journal_name: '',
  indexing: 'Not specified',
  document_type: 'research_document',
  pdf_url: '/pdfs/mathematical-modeling-peristaltic-flows.pdf',
};
