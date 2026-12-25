export const DEPARTMENT_HEADS = [
  { department: 'cse', slug: 'kothapalli-venkata-rao', name: 'Dr. Kothapalli Venkata Rao', designation: 'Professor & Head', qualification: 'M.Tech, Ph.D' },
  { department: 'aids', slug: 'manjunath-t-k', name: 'Dr. Manjunath T K', designation: 'Professor and Head', qualification: 'B.E., M.Tech, PhD (Post.Doc)' },
  { department: 'csbs', slug: 'ramesh-babu-n', name: 'Prof. Ramesh Babu N', designation: 'Associate Professor & Head', qualification: 'B.E., M.Tech, Ph.D' },
  { department: 'civil', slug: 'arekal-vijay', name: 'Dr. Arekal Vijay', designation: 'Professor and Head of the Department', qualification: 'Ph.D' },
  { department: 'mechanical', slug: 'balaji-b', name: 'Dr. B. Balaji', designation: 'Professor and HoD, Associate Director – Admissions and PR', qualification: 'M.Tech, MISTE, MIE, Ph.D' },
  { department: 'ece', slug: 'k-senthil-babu', name: 'Dr. K Senthil Babu', designation: 'Professor & Head', qualification: 'M.Tech, Ph.D' },
  { department: 'chemistry', slug: 'swarna-s', name: 'Dr. Swarna S', designation: 'Associate Professor & HoD', qualification: 'M.Sc., Ph.D' },
  { department: 'physics', slug: 'pavithra-j', name: 'Dr. Pavithra J', designation: 'Associate Professor & HoD', qualification: 'M.Sc, B.Ed, KSET, Ph.D' },
] as const;

export function headPhoto(slug: string) {
  return `/images/faculty/${slug}-desk.png`;
}
