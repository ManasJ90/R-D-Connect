'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  FlaskConical, 
  ArrowLeft, 
  Printer, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  FileText, 
  AlertTriangle,
  Building2
} from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { equipmentInDepartment } from '@/lib/initial-equipment';
import { Equipment, Department } from '@/types/database';
import { triggerPrint } from '@/lib/utils';

export default function EquipmentProfilePage() {
  const params = useParams();
  const id = (params?.id as string) || '';

  const [equipment, setEquipment] = useState<Equipment | null>(null);
  const [department, setDepartment] = useState<Department | null>(null);
  const [relatedDepartments, setRelatedDepartments] = useState<Department[]>([]);

  useEffect(() => {
    if (!id) return;
    const eq = StorageService.getEquipmentById(id);
    if (eq) {
      setEquipment(eq);
      const dep = StorageService.getDepartments().find(d => d.id === eq.department_id);
      if (dep) setDepartment(dep);
      setRelatedDepartments(StorageService.getDepartments().filter(d => equipmentInDepartment(eq, d.id)));
    }
  }, [id]);

  if (!equipment) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] py-20 px-4 text-center">
        <div className="max-w-md mx-auto bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <FlaskConical className="w-12 h-12 text-[#A81F24] mx-auto" />
          <h2 className="text-xl font-bold text-[#0B2A5B]">Equipment Not Found</h2>
          <p className="text-xs text-slate-600">
            The requested equipment entry does not exist in the institutional register.
          </p>
          <Link
            href="/facilities"
            className="inline-block bg-[#0B2A5B] text-white px-5 py-2 rounded text-xs font-semibold"
          >
            ← Back to Facilities Directory
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-4xl mx-auto px-4 space-y-6">
        {/* Navigation & Print Action */}
        <div className="flex items-center justify-between no-print border-b border-slate-200 pb-4">
          <Link
            href="/facilities"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2A5B] hover:text-[#A81F24]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Facilities Catalog</span>
          </Link>

          <button
            onClick={triggerPrint}
            className="inline-flex items-center gap-1.5 bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-4 py-2 rounded-md text-xs font-semibold shadow transition-colors"
          >
            <Printer className="w-4 h-4 text-amber-300" />
            <span>Export Technical Spec Sheet (PDF)</span>
          </button>
        </div>

        {/* Printable Technical Spec Sheet Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
          {equipment.photo_url && <img src={equipment.photo_url} alt={equipment.name} className="max-h-96 w-full rounded-xl bg-slate-100 object-contain" />}
          {/* Header */}
          <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-[#0B2A5B] text-amber-300 font-mono text-xs font-bold px-2.5 py-0.5 rounded">
                  {department ? department.code : 'KSSEM'}
                </span>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded uppercase ${
                  equipment.status === 'available' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  Status: {equipment.status.replace('_', ' ')}
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-[#0B2A5B]">
                {equipment.name}
              </h1>

              <div className="text-xs text-slate-500 mt-1">
                {relatedDepartments.length ? relatedDepartments.map(d => d.name).join(' · ') : 'K. S. School of Engineering and Management'}
              </div>
            </div>

            <div className="text-right text-xs text-slate-500">
              <div className="font-mono text-[11px]">KSSEM-EQ-{equipment.id.toUpperCase()}</div>
              {equipment.purchase_year && <div>Commissioned: {equipment.purchase_year}</div>}
              {equipment.cost && <div className="font-bold text-slate-700">Cost: {equipment.cost}</div>}
            </div>
          </div>

          {/* Model & Make */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl text-xs">
            {equipment.model_make && <div>
              <span className="text-slate-400 font-bold block mb-0.5">MODEL / MAKE</span>
              <span className="font-semibold text-slate-900 text-sm">{equipment.model_make}</span>
            </div>}
            <div>
              <span className="text-slate-400 font-bold block mb-0.5">INSTALLED LOCATION</span>
              <span className="font-semibold text-slate-900 text-sm">{equipment.location}</span>
            </div>
          </div>

          {/* Technical Specifications */}
          {equipment.specifications && <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#A81F24] font-cinzel">
              Technical Specifications & Capabilities
            </h3>
            <div className="bg-white p-4 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed font-mono whitespace-pre-line">
              {equipment.specifications}
            </div>
          </div>}

          {/* Operating & Usage Instructions */}
          {equipment.usage_instructions && (
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B2A5B] font-cinzel">
                Operating Guidelines & Safety Norms
              </h3>
              <p className="bg-amber-50/60 p-4 rounded-xl border border-amber-200 text-xs text-slate-700 leading-relaxed">
                {equipment.usage_instructions}
              </p>
            </div>
          )}

          {/* Slot Booking and Technician Contact */}
          {equipment.booking_contact && <div className="border-t border-slate-200 pt-6 space-y-3">
            <h3 className="text-sm font-bold text-[#0B2A5B]">
              Testing Slot Booking & Inquiry Contact
            </h3>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
              <div>
                <span className="text-slate-500 block mb-0.5">Authorized Lab In-Charge:</span>
                <span className="font-bold text-slate-900">{equipment.booking_contact}</span>
              </div>

              <Link
                href="/rd/contact"
                className="bg-[#A81F24] hover:bg-[#8B1117] text-white px-4 py-2 rounded text-xs font-semibold shadow transition-colors no-print"
              >
                Submit Slot Reservation Request →
              </Link>
            </div>
          </div>}
        </div>
      </div>
    </div>
  );
}
