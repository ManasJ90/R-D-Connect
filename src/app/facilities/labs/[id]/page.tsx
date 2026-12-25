'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, MapPin } from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { Department, Lab } from '@/types/database';
import { formatLabLocation } from '@/lib/lab-location';
import { labSoftware } from '@/lib/lab-software';
import { SoftwareList } from '@/components/SoftwareList';

export default function LabProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [lab, setLab] = useState<Lab | null>(null);
  const [department, setDepartment] = useState<Department | undefined>();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const record = StorageService.getLabs().find(l => l.id === id) || null;
    setLab(record);
    setDepartment(StorageService.getDepartments().find(d => d.id === record?.department_id));
    setLoaded(true);
  }, [id]);

  const location = lab ? formatLabLocation(lab) : '';
  return (
    <main className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="mx-auto max-w-4xl space-y-6 px-4">
        <Link href="/facilities" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2A5B] hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to facilities
        </Link>
        {lab ? (
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {lab.photo_url && <img src={lab.photo_url} alt={lab.name} className="max-h-[480px] w-full object-contain bg-slate-100" />}
            <div className="space-y-4 p-6 md:p-8">
              {department && <Link href={`/departments/${department.slug}`} className="text-sm font-semibold text-[#A81F24] hover:underline">{department.name}</Link>}
              <h1 className="text-3xl font-bold font-heading text-[#0B2A5B]">{lab.name}</h1>
              {location && <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-900">
                <MapPin className="h-4 w-4" /> {location}
              </span>}
              <p className="text-slate-600">{lab.description}</p>
              <SoftwareList software={labSoftware(lab)} />
            </div>
          </article>
        ) : loaded && <p className="text-slate-600">Laboratory not found.</p>}
      </div>
    </main>
  );
}
