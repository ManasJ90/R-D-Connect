'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Award, Search, Filter, Printer, CheckCircle, ShieldCheck } from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { FacultySearchInput } from '@/components/FacultySearchInput';
import { Patent, Department } from '@/types/database';
import { triggerPrint } from '@/lib/utils';

export default function PatentsPage() {
  const [patents, setPatents] = useState<Patent[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setPatents(StorageService.getPatents());
    setDepartments(StorageService.getDepartments());
  }, []);

  const filteredPatents = patents.filter((pt) => {
    const q = searchQuery.toLowerCase();
    return (
      pt.title.toLowerCase().includes(q) ||
      pt.application_number.toLowerCase().includes(q) ||
      pt.inventors.some(inv => inv.toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6 no-print">
          <div>
            <div className="text-xs font-semibold text-[#A81F24] uppercase tracking-wider mb-2">
              Intellectual Property Rights (IPR)
            </div>
            <h1 className="text-3xl font-extrabold font-heading text-[#0B2A5B]">
              Patents & Inventions Portfolio
            </h1>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl">
              Patents filed, published, and granted through the KSSEM IPR facilitation cell in partnership with national patent attorney networks.
            </p>
          </div>

          <button
            onClick={triggerPrint}
            className="inline-flex items-center gap-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-3.5 py-2 rounded-md text-xs font-semibold shadow-2xs transition-colors"
          >
            <Printer className="w-4 h-4 text-[#0B2A5B]" />
            <span>Print IPR Register</span>
          </button>
        </div>

        {/* Search */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs no-print">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <FacultySearchInput
              type="text"
              placeholder="Search by patent title, application number, or inventor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
            />
          </div>
        </div>

        {/* Content or Graceful Empty State */}
        {filteredPatents.length === 0 ? (
          <div className="text-center py-20 px-4 bg-white rounded-xl border border-dashed border-slate-300 space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
              <Award className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-800">No patents listed yet</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {patents.length === 0
                  ? "The portal is initialized with zero sample data as requested. Approved patent filings will be indexed here."
                  : "No patents matching your query."}
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-4 py-2 rounded-md text-xs font-semibold shadow transition-colors"
              >
                <span>IPR Cell / Admin Login</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPatents.map((pat) => (
              <div
                key={pat.id}
                className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold bg-[#A81F24] text-white px-2 py-0.5 rounded">
                    {pat.status}
                  </span>
                  {pat.grant_year && (
                    <span className="text-xs font-mono text-slate-500">Year: {pat.grant_year}</span>
                  )}
                </div>

                <h3 className="text-base font-bold text-[#0B2A5B] leading-snug">
                  {pat.title}
                </h3>

                <div className="text-xs text-slate-600 space-y-1 bg-slate-50 p-3 rounded-lg">
                  <div><strong>Application / Patent No:</strong> <span className="font-mono text-slate-900">{pat.application_number}</span></div>
                  <div><strong>Inventors:</strong> {pat.inventors.join(', ')}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
