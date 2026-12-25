'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  BookMarked, 
  Search, 
  Filter, 
  Award, 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle2,
  Clock,
  Printer
} from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { FacultySearchInput } from '@/components/FacultySearchInput';
import { Project, Department } from '@/types/database';
import { triggerPrint } from '@/lib/utils';

export default function FundedProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [deptFilter, setDeptFilter] = useState('ALL');

  useEffect(() => {
    setProjects(StorageService.getProjects());
    setDepartments(StorageService.getDepartments());
  }, []);

  const filteredProjects = projects.filter((p) => {
    const matchesStatus = statusFilter === 'ALL' || p.status === statusFilter;
    const matchesDept = deptFilter === 'ALL' || p.department_id === deptFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      p.title.toLowerCase().includes(q) ||
      p.funding_agency.toLowerCase().includes(q) ||
      p.principal_investigator_name.toLowerCase().includes(q);
    return matchesStatus && matchesDept && matchesSearch;
  });

  const getDeptCode = (deptId: string) => {
    const d = departments.find(dep => dep.id === deptId);
    return d ? d.code : deptId;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6 no-print">
          <div>
            <div className="text-xs font-semibold text-[#A81F24] uppercase tracking-wider mb-2">
              Extramural & Institutional Research
            </div>
            <h1 className="text-3xl font-extrabold font-heading text-[#0B2A5B]">
              Funded Research Projects & Grants
            </h1>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl">
              Sponsored research projects backed by VGST (Govt. of Karnataka), AICTE, DST, and institutional seed grants.
            </p>
          </div>

          <button
            onClick={triggerPrint}
            className="inline-flex items-center gap-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-3.5 py-2 rounded-md text-xs font-semibold shadow-2xs transition-colors"
          >
            <Printer className="w-4 h-4 text-[#0B2A5B]" />
            <span>Print Grant Register</span>
          </button>
        </div>

        {/* Filter Controls */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between no-print">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <FacultySearchInput
              type="text"
              placeholder="Search by project title, PI name, or funding agency..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-slate-200 rounded-lg px-3 py-2 text-xs bg-white"
            >
              <option value="ALL">All Statuses</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
              <option value="sanctioned">Sanctioned</option>
            </select>

            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="border border-slate-200 rounded-lg px-3 py-2 text-xs bg-white"
            >
              <option value="ALL">All Departments</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.code}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Projects Content or Graceful Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 px-4 bg-white rounded-xl border border-dashed border-slate-300 space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
              <BookMarked className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-800">No funded projects listed yet</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {projects.length === 0
                  ? "The portal is initialized with zero sample data as requested. Sponsored grants will be visible here once logged by Principal Investigators."
                  : "No projects matching the selected filter."}
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-4 py-2 rounded-md text-xs font-semibold shadow transition-colors"
              >
                <span>PI / Admin Portal Login</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all p-6 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="bg-[#0B2A5B]/10 text-[#0B2A5B] font-mono text-xs font-bold px-2.5 py-0.5 rounded">
                      {getDeptCode(proj.department_id)}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      proj.status === 'ongoing' ? 'bg-blue-100 text-blue-800' :
                      proj.status === 'completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {proj.status}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#0B2A5B] leading-snug">
                    {proj.title}
                  </h3>

                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-xs text-slate-700 space-y-1">
                    <div><strong>Funding Body:</strong> {proj.funding_agency}</div>
                    <div><strong>Principal Investigator:</strong> {proj.principal_investigator_name}</div>
                    <div><strong>Sanctioned Amount:</strong> <span className="font-bold text-[#A81F24]">{proj.amount}</span></div>
                    <div><strong>Duration:</strong> {proj.start_year} - {proj.end_year || 'Present'}</div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
