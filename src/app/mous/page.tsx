'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Handshake, Search, Building2, Calendar, CheckCircle2, Printer } from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { MoU, Department } from '@/types/database';
import { triggerPrint } from '@/lib/utils';

export default function MoUsPage() {
  const [mous, setMoUs] = useState<MoU[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    setMoUs(StorageService.getMoUs());
    setDepartments(StorageService.getDepartments());
  }, []);

  const getDeptCode = (deptId: string) => {
    const d = departments.find(dep => dep.id === deptId);
    return d ? d.code : deptId;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6 no-print">
          <div>
            <div className="text-xs font-semibold text-[#A81F24] uppercase tracking-wider mb-2">
              Industry - Academia Connect
            </div>
            <h1 className="text-3xl font-extrabold font-heading text-[#0B2A5B]">
              MoUs & Strategic Collaborations
            </h1>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl">
              Formal Memorandums of Understanding signed with tier-1 technology giants, public sector enterprises, and research institutes.
            </p>
          </div>

          <button
            onClick={triggerPrint}
            className="inline-flex items-center gap-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-3.5 py-2 rounded-md text-xs font-semibold shadow-2xs transition-colors"
          >
            <Printer className="w-4 h-4 text-[#0B2A5B]" />
            <span>Print MoU Register</span>
          </button>
        </div>

        {mous.length === 0 ? (
          <div className="text-center py-20 px-4 bg-white rounded-xl border border-dashed border-slate-300 space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
              <Handshake className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-800">No MoUs logged yet</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Initial state contains zero mock records. Institutional MoUs and industry tie-ups can be added via the administrator portal.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-4 py-2 rounded-md text-xs font-semibold shadow transition-colors"
              >
                <span>Log into Admin to Register MoU</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mous.map((mou) => (
              <div
                key={mou.id}
                className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="bg-[#0B2A5B]/10 text-[#0B2A5B] font-mono text-xs font-bold px-2 py-0.5 rounded">
                    {getDeptCode(mou.department_id)}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    Valid for {mou.validity_years} Years
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#0B2A5B]">
                  {mou.organization_name}
                </h3>

                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg space-y-1">
                  <div><strong>Signing Date:</strong> {mou.signed_date}</div>
                  <div><strong>Scope of Collaboration:</strong> {mou.focus_area}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
