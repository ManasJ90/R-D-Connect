import { Faculty } from '@/types/database';
import { DEPARTMENT_HEADS, headPhoto } from '@/lib/department-heads';

// Department affiliations and contact details were not included in the supplied cards.
const cards = [
  ['kishore-m', 'Dr. Kishore M', 'Associate Professor', 'Ph.D'],
  ['ravikiran-ba', 'Mr. Ravikiran B.A', 'Assistant Professor', 'M.S'],
  ['radhika-ks', 'Mrs. Radhika K.S', 'Lab Technician', 'ITI'],
  ['arekal-vijay', 'Dr. Arekal Vijay', 'Professor and Head of the Department', 'Ph.D'],
  ['suresh-ramaswwamy-reddy', 'Dr. Suresh Ramaswwamy Reddy', 'Principal/Director', 'PhD (IISc)'],
  ['rashmi-hr', 'Dr. Rashmi H R', 'Associate Professor', 'Ph.D (Environmental Engineering)'],
  ['manjunath-b', 'Mr. Manjunath B', 'Assistant Professor', 'M.Tech (PhD)'],
  ['balaji-b', 'Dr. Balaji B', 'Professor & Head and Associate Director, Admissions & PR', 'M.Tech, MISTE, MIE, Ph.D'],
  ['parashuram-a-kutakanakeri', 'Dr. Parashuram A Kutakanakeri', 'Assistant Professor', 'M.Tech, Ph.D'],
  ['m-devarajulu', 'Mr. M. Devarajulu', 'Instructor', 'ITI'],
  ['pavithra-j', 'Dr. Pavithra J', 'Associate Professor and HoD', 'M.Sc, B.Ed, KSET, Ph.D'],
  ['ratnakota-divya-bharathi', 'Ratnakota Divya Bharathi', 'Attender', 'PUC (Nursing)'],
];

const originalFaculty: Faculty[] = cards.map(([slug, name, designation, qualification]) => ({
  id: `faculty-${slug}`,
  department_id: '',
  name,
  designation,
  qualification,
  specialization: '',
  research_interests: [],
  email: '',
  photo_url: `/images/faculty/${slug}.png`,
  is_active: true,
  created_at: '2026-12-25T00:00:00.000Z',
}));

const additionalCards = [
  ['c-vasudev', 'Dr. C Vasudev', 'Professor & Head', 'M.Sc., M.Phil, Ph.D, M.A. (Tel.Litt), MIAENG, FMIRED', 'dept-applied-science'],
  ['vinutha-s-v', 'Dr. Vinutha S V', 'Associate Professor', 'M.Sc, M.Phil, Ph.D', 'dept-applied-science'],
  ['lakshmi-b', 'Dr. Lakshmi B', 'Associate Professor', 'M.Sc., Ph.D.', 'dept-applied-science'],
  ['radha-h-r', 'Dr. Radha H R', 'Associate Professor', 'M.Sc., Ph.D', 'dept-applied-science'],
  ['anitha-r', 'Dr. Anitha R', 'Assistant Professor', 'M.Sc., M.Phil, Ph.D.', 'dept-applied-science'],
  ['pavana-h', 'Dr. Pavana H', 'Assistant Professor', 'B.E., M.Tech, Ph.D', 'dept-aids'],
];

const additions: Faculty[] = additionalCards.map(([slug, name, designation, qualification, department_id]) => ({
  id: `faculty-${slug}`, name, designation, qualification, department_id,
  photo_url: headPhoto(slug), specialization: '', research_interests: [], email: '',
  is_active: true, created_at: '2026-12-25T00:00:00.000Z',
}));

export const INITIAL_FACULTY: Faculty[] = [
  ...originalFaculty.map(f => {
    const head = DEPARTMENT_HEADS.find(h => f.id === `faculty-${h.slug}`);
    return head ? { ...f, name: head.name, designation: head.designation, qualification: head.qualification,
      department_id: `dept-${head.department === 'mechanical' ? 'mech' : head.department}` } : f;
  }),
  ...additions,
  ...DEPARTMENT_HEADS.filter(h => !originalFaculty.some(f => f.id === `faculty-${h.slug}`)).map(h => ({
    id: `faculty-${h.slug}`, name: h.name, designation: h.designation, qualification: h.qualification,
    department_id: `dept-${h.department}`, photo_url: headPhoto(h.slug), specialization: '',
    research_interests: [], email: '', is_active: true, created_at: '2026-12-25T00:00:00.000Z',
  })),
];
