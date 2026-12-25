'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Building2, ArrowRight, BookOpen, ShieldCheck, Award } from 'lucide-react';
import { DepartmentHeads } from '@/components/DepartmentHeads';
import { StorageService } from '@/lib/storage';
import { Department } from '@/types/database';

export default function DepartmentsIndexPage() {
  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    setDepartments(StorageService.getDepartments());
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Breadcrumb & Header */}
        <div className="border-b border-slate-200 pb-6">
          <div className="text-xs font-semibold text-[#A81F24] uppercase tracking-wider mb-2">
            Academic Infrastructure
          </div>
          <h1 className="text-3xl font-extrabold font-heading text-[#0B2A5B]">
            Department Research Sub-Portals
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
            Each academic department at KSSEM maintains an autonomous research profile including VTU-recognized research centers, specialized lab facilities, faculty CVs, funded grants, and patented innovations.
          </p>
        </div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <div
              key={dept.id}
              className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-[#0B2A5B] text-amber-300 font-mono text-xs font-bold px-2.5 py-1 rounded">
                    {dept.code}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">8 Sub-Portal Tabs</span>
                </div>

                <h3 className="text-lg font-bold text-[#0B2A5B] hover:text-[#A81F24] transition-colors">
                  {dept.name}
                </h3>

                <p className="text-xs text-slate-600 mt-2.5 line-clamp-3 leading-relaxed">
                  {dept.vision}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-700">
                  <div className="font-semibold text-slate-900 mb-0.5">Head of Department:</div>
                  <DepartmentHeads department={dept} />
                </div>

                {dept.thrust_areas && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {dept.thrust_areas.slice(0, 3).map((ta, i) => (
                      <span key={i} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                        {ta}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-medium">
                  Sub-Portal & Labs
                </span>
                <Link
                  href={`/departments/${dept.slug}`}
                  className="text-xs font-bold text-[#A81F24] hover:text-[#0B2A5B] flex items-center gap-1 transition-colors"
                >
                  <span>Open Portal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
