import Link from 'next/link';
import { Department } from '@/types/database';
import { DEPARTMENT_HEADS, headPhoto } from '@/lib/department-heads';

export function DepartmentHeads({ department, large = false }: { department: Department; large?: boolean }) {
  const related = department.slug === 'applied-science'
    ? DEPARTMENT_HEADS.filter(h => h.department === 'chemistry' || h.department === 'physics')
    : [];
  const head = DEPARTMENT_HEADS.find(h => h.department === department.slug);
  const entries = related.length
    ? related.map(h => ({ name: h.name, photo: headPhoto(h.slug), title: h.designation, href: `/departments/${h.department}` }))
    : [{ name: department.hod_name, photo: department.hod_photo_url, title: head?.designation || 'Head of Department', href: '' }];

  return (
    <div className={large ? 'grid gap-4 sm:grid-cols-2' : 'space-y-3'}>
      {entries.filter(entry => entry.name && entry.name !== 'Not yet specified').map(entry => (
        <div key={entry.name} className={large ? 'rounded-xl border border-slate-200 bg-slate-50 p-4' : 'flex items-center gap-3'}>
          {entry.photo && (
            <img src={entry.photo} alt={entry.name}
              className={large ? 'mb-3 aspect-[4/3] w-full rounded-xl object-cover' : 'h-14 w-14 shrink-0 rounded-full border border-slate-200 object-cover object-[center_30%]'} />
          )}
          <div>
            <div className="font-bold text-[#0B2A5B]">{entry.name}</div>
            <div className="text-xs text-slate-600">{entry.title}</div>
            {entry.href && <Link href={entry.href} className="text-xs font-semibold text-[#A81F24] hover:underline">Open department</Link>}
          </div>
        </div>
      ))}
    </div>
  );
}
