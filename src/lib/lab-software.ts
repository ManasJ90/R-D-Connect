import { Lab } from '@/types/database';

export const COMPUTING_SOFTWARE = [
  'MS (Microsoft)', 'Oracle', 'Jupyter Notebook', 'Ubuntu', 'DBMS', 'MATLAB',
];

const computingDepartments = new Set(['dept-csbs', 'dept-cse', 'dept-aids']);

export function departmentSoftware(departmentId: string): string[] {
  return computingDepartments.has(departmentId) ? COMPUTING_SOFTWARE : [];
}

export function labSoftware(lab: Lab): string[] {
  return Array.from(new Set([...(lab.software || []), ...departmentSoftware(lab.department_id)]));
}

export function matchesSoftware(software: string[], query: string): boolean {
  const q = query.toLowerCase().trim();
  return !!q && software.some(name => name.toLowerCase().includes(q));
}
