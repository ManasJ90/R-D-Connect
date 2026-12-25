import { Faculty } from '@/types/database';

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

export const INITIAL_FACULTY: Faculty[] = cards.map(([slug, name, designation, qualification]) => ({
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
