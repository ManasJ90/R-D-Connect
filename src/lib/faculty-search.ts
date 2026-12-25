import { Faculty } from '@/types/database';

function normalize(value: string): string {
  return value.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export function matchesFaculty(faculty: Faculty, query: string): boolean {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const fields = [faculty.name, faculty.designation, faculty.qualification,
    faculty.specialization, ...(faculty.research_interests || [])];
  const searchable = fields.map(normalize).join(' ');
  return words.every(word => searchable.includes(word));
}
