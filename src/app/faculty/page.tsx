'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Users, 
  Search, 
  Filter, 
  ExternalLink, 
  BookOpen, 
  GraduationCap, 
  Mail, 
  Phone, 
  Printer, 
  Sparkles, 
  Building2, 
  FileText,
  User,
  ArrowRight
} from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { Faculty, Department } from '@/types/database';
import { triggerPrint } from '@/lib/utils';

export default function FacultyDirectoryPage() {
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');

  useEffect(() => {
    setFaculty(StorageService.getFaculty());
    setDepartments(StorageService.getDepartments());
  }, []);

  const filteredFaculty = faculty.filter((f) => {
    const matchesDept = selectedDept === 'ALL' || f.department_id === selectedDept;
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      f.name.toLowerCase().includes(q) ||
      f.designation.toLowerCase().includes(q) ||
      f.specialization.toLowerCase().includes(q) ||
      f.research_interests.some(r => r.toLowerCase().includes(q));
    return matchesDept && matchesSearch;
  });

  const getDeptCode = (deptId: string) => {
    const d = departments.find(dep => dep.id === deptId);
    return d ? d.code : deptId;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6 no-print">
          <div>
            <div className="text-xs font-semibold text-[#A81F24] uppercase tracking-wider mb-2">
              Human Capital & Research Scholars
            </div>
            <h1 className="text-3xl font-extrabold font-heading text-[#0B2A5B]">
              Faculty & Research Directory
            </h1>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
              Comprehensive institutional directory of professors, associate professors, Ph.D. research supervisors, and technical mentors across all departments.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={triggerPrint}
              className="inline-flex items-center gap-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-3.5 py-2 rounded-lg text-xs font-semibold shadow-2xs transition-colors"
            >
              <Printer className="w-4 h-4 text-[#0B2A5B]" />
              <span>Print / Export PDF</span>
            </button>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between no-print">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by faculty name, designation, research interest, or domain..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter className="w-4 h-4 text-slate-500" />
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full md:w-64 border border-slate-200 rounded-xl px-3 py-2.5 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
            >
              <option value="ALL">All Departments</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.code})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Faculty Grid or Graceful Empty State */}
        {filteredFaculty.length === 0 ? (
          /* Graceful Empty State */
          <div className="text-center py-20 px-4 bg-white rounded-2xl border border-dashed border-slate-300 space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
              <Users className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-800">No faculty registered yet</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {faculty.length === 0
                  ? "The portal is initialized with zero sample data as requested. Department administrators can register faculty members with their photographs from the secure admin dashboard."
                  : "No faculty found matching the selected search query or department filter."}
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-4 py-2 rounded-lg text-xs font-semibold shadow transition-colors"
              >
                <span>Authorized Faculty / Admin Login</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFaculty.map((fac) => (
              <div
                key={fac.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar with Department & Experience */}
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="bg-[#0B2A5B]/10 text-[#0B2A5B] font-mono text-[11px] font-bold px-2.5 py-0.5 rounded">
                      {getDeptCode(fac.department_id)}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {fac.experience_years ? `${fac.experience_years} yrs exp` : 'Faculty Scholar'}
                    </span>
                  </div>

                  {/* Faculty Photograph & Header Block */}
                  <div className="flex items-start gap-4 mb-4">
                    {/* Dedicated Faculty Photograph Space */}
                    <div className="w-18 h-18 rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-200 shadow-xs flex-shrink-0 flex items-center justify-center group-hover:border-[#0B2A5B] transition-colors">
                      {fac.photo_url ? (
                        <img
                          src={fac.photo_url}
                          alt={fac.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#0B2A5B] to-[#5A0A0F] text-amber-300 flex items-center justify-center font-bold text-lg font-cinzel">
                          {fac.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-bold text-[#0B2A5B] group-hover:text-[#A81F24] transition-colors leading-snug truncate">
                        {fac.name}
                      </h3>
                      <div className="text-xs font-semibold text-[#A81F24] mt-0.5">
                        {fac.designation}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                        {fac.qualification}
                      </div>
                    </div>
                  </div>

                  {/* Specialization & Thrust Interests */}
                  <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-700">
                    <div>
                      <strong className="text-slate-900">Specialization:</strong> {fac.specialization}
                    </div>

                    {fac.research_interests && fac.research_interests.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {fac.research_interests.slice(0, 3).map((ri, idx) => (
                          <span key={idx} className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded font-medium">
                            {ri}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Outbound Links and CV button */}
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {fac.google_scholar_url && (
                      <a 
                        href={fac.google_scholar_url} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold hover:underline"
                        title="Google Scholar Profile"
                      >
                        Scholar
                      </a>
                    )}
                    {fac.scopus_url && (
                      <a 
                        href={fac.scopus_url} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-[10px] bg-orange-50 text-orange-700 px-2 py-0.5 rounded font-bold hover:underline"
                        title="Scopus Author Profile"
                      >
                        Scopus
                      </a>
                    )}
                    {fac.orcid_url && (
                      <a 
                        href={fac.orcid_url} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-bold hover:underline"
                        title="ORCID Profile"
                      >
                        ORCID
                      </a>
                    )}
                  </div>

                  <Link
                    href={`/faculty/${fac.id}`}
                    className="text-xs font-bold text-[#0B2A5B] hover:text-[#A81F24] flex items-center gap-1 transition-colors"
                  >
                    <span>View CV</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
