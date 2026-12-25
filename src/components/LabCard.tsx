import Link from 'next/link';
import { ArrowRight, FlaskConical, MapPin } from 'lucide-react';
import { Lab } from '@/types/database';
import { formatLabLocation } from '@/lib/lab-location';
import { labSoftware } from '@/lib/lab-software';
import { SoftwareList } from '@/components/SoftwareList';

export function LabCard({ lab }: { lab: Lab }) {
  const location = formatLabLocation(lab);
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <Link href={`/facilities/labs/${lab.id}`} className="block">
        {lab.photo_url ? (
          <img src={lab.photo_url} alt={lab.name} className="aspect-[16/9] w-full bg-slate-100 object-contain" />
        ) : (
          <div className="flex aspect-[16/9] items-center justify-center bg-slate-100 text-slate-400">
            <FlaskConical className="h-8 w-8" />
          </div>
        )}
      </Link>
      <div className="space-y-3 p-5">
        <h3 className="text-lg font-bold text-[#0B2A5B]">{lab.name}</h3>
        {location && (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900">
            <MapPin className="h-3.5 w-3.5" /> {location}
          </span>
        )}
        {lab.description && <p className="text-sm text-slate-600">{lab.description}</p>}
        <SoftwareList software={labSoftware(lab)} />
        <Link href={`/facilities/labs/${lab.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-[#A81F24] hover:underline">
          View laboratory <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
