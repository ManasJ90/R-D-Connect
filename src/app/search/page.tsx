'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Search, 
  Users, 
  FlaskConical, 
  BookMarked, 
  FileText, 
  Award, 
  ArrowRight,
  Building2
} from 'lucide-react';
import { matchesFaculty } from '@/lib/faculty-search';
import { StorageService } from '@/lib/storage';
import { FacultySearchInput } from '@/components/FacultySearchInput';
import { Faculty, Equipment, Project, Publication, Patent, Department } from '@/types/database';

export default function UniversalSearchPage() {
  const [query, setQuery] = useState('');
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [publications, setPublications] = useState<Publication[]>([]);
  const [patents, setPatents] = useState<Patent[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    setFaculty(StorageService.getFaculty());
    setEquipment(StorageService.getEquipment());
    setProjects(StorageService.getProjects());
    setPublications(StorageService.getPublications());
    setPatents(StorageService.getPatents());
    setDepartments(StorageService.getDepartments());
  }, []);

  const q = query.toLowerCase().trim();

  const matchingFaculty = q ? faculty.filter(f => matchesFaculty(f, q)) : [];

  const matchingEquipment = q ? equipment.filter(e => 
    e.name.toLowerCase().includes(q) ||
    e.model_make.toLowerCase().includes(q) ||
    e.specifications.toLowerCase().includes(q)
  ) : [];

  const matchingProjects = q ? projects.filter(p => 
    p.title.toLowerCase().includes(q) ||
    p.funding_agency.toLowerCase().includes(q) ||
    p.principal_investigator_name.toLowerCase().includes(q)
  ) : [];

  const matchingPubs = q ? publications.filter(pb => 
    pb.title.toLowerCase().includes(q) ||
    pb.journal_name.toLowerCase().includes(q)
  ) : [];

  const matchingPatents = q ? patents.filter(pt => 
    pt.title.toLowerCase().includes(q) ||
    pt.application_number.toLowerCase().includes(q)
  ) : [];

  const totalResults = matchingFaculty.length + matchingEquipment.length + matchingProjects.length + matchingPubs.length + matchingPatents.length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-5xl mx-auto px-4 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="text-xs font-semibold text-[#A81F24] uppercase tracking-wider">
            Federated Search Engine
          </div>
          <h1 className="text-3xl font-extrabold font-heading text-[#0B2A5B]">
            Universal R&D Search
          </h1>
          <p className="text-xs md:text-sm text-slate-600">
            Search across faculty members, specialized equipment, funded grants, Scopus papers, and patents.
          </p>
        </div>

        {/* Large Search Box */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-md">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <FacultySearchInput
              type="text"
              autoFocus
              placeholder="Search faculty, UTM, deep learning, grants, patents, authors..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
            />
          </div>
        </div>

        {/* Results Overview */}
        {query && (
          <div className="text-xs font-semibold text-slate-500 px-2">
            Found <strong>{totalResults}</strong> result{totalResults !== 1 ? 's' : ''} for &quot;{query}&quot;
          </div>
        )}

        {/* Results Categorized */}
        {query ? (
          totalResults === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-dashed border-slate-200 text-xs text-slate-500">
              No matching records found. Try searching for &quot;UTM&quot;, &quot;Computer&quot;, &quot;AI&quot;, or &quot;Concrete&quot;.
            </div>
          ) : (
            <div className="space-y-6">
              {/* Faculty Matches */}
              {matchingFaculty.length > 0 && (
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0B2A5B] uppercase tracking-wider border-b border-slate-100 pb-2">
                    <Users className="w-4 h-4 text-[#A81F24]" />
                    <span>Faculty Profiles ({matchingFaculty.length})</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {matchingFaculty.map(f => (
                      <div key={f.id} className="py-2.5 flex items-center justify-between text-xs">
                        <div>
                          <div className="font-bold text-[#0B2A5B]">{f.name}</div>
                          <div className="text-slate-500">{f.designation} • {f.specialization}</div>
                        </div>
                        <Link href={`/faculty/${f.id}`} className="text-[#A81F24] font-semibold hover:underline">
                          View CV →
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Equipment Matches */}
              {matchingEquipment.length > 0 && (
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0B2A5B] uppercase tracking-wider border-b border-slate-100 pb-2">
                    <FlaskConical className="w-4 h-4 text-emerald-600" />
                    <span>Laboratories & Equipment ({matchingEquipment.length})</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {matchingEquipment.map(eq => (
                      <div key={eq.id} className="py-2.5 flex items-center justify-between text-xs">
                        <div>
                          <div className="font-bold text-[#0B2A5B]">{eq.name}</div>
                          <div className="text-slate-500">{eq.model_make} • {eq.location}</div>
                        </div>
                        <Link href={`/facilities/${eq.id}`} className="text-[#A81F24] font-semibold hover:underline">
                          Spec Sheet →
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects Matches */}
              {matchingProjects.length > 0 && (
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0B2A5B] uppercase tracking-wider border-b border-slate-100 pb-2">
                    <BookMarked className="w-4 h-4 text-blue-600" />
                    <span>Funded Projects ({matchingProjects.length})</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {matchingProjects.map(pr => (
                      <div key={pr.id} className="py-2.5 text-xs">
                        <div className="font-bold text-[#0B2A5B]">{pr.title}</div>
                        <div className="text-slate-500">PI: {pr.principal_investigator_name} • Agency: {pr.funding_agency} ({pr.amount})</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Publication Matches */}
              {matchingPubs.length > 0 && (
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0B2A5B] uppercase tracking-wider border-b border-slate-100 pb-2">
                    <FileText className="w-4 h-4 text-[#8B1117]" />
                    <span>Publications ({matchingPubs.length})</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {matchingPubs.map(pb => (
                      <div key={pb.id} className="py-2.5 text-xs">
                        <div className="font-bold text-[#0B2A5B]">{pb.title}</div>
                        <div className="text-slate-500">{pb.journal_name} ({pb.year}) • {pb.indexing}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/departments" className="p-4 bg-white rounded-xl border border-slate-200 hover:border-[#0B2A5B] text-center space-y-1 transition-colors">
              <Building2 className="w-6 h-6 text-[#A81F24] mx-auto" />
              <div className="text-xs font-bold text-[#0B2A5B]">{departments.length} Departments</div>
              <div className="text-[11px] text-slate-500">Sub-portals & HOD desks</div>
            </Link>

            <Link href="/faculty" className="p-4 bg-white rounded-xl border border-slate-200 hover:border-[#0B2A5B] text-center space-y-1 transition-colors">
              <Users className="w-6 h-6 text-[#0B2A5B] mx-auto" />
              <div className="text-xs font-bold text-[#0B2A5B]">Faculty Directory</div>
              <div className="text-[11px] text-slate-500">CVs & Google Scholar</div>
            </Link>

            <Link href="/facilities" className="p-4 bg-white rounded-xl border border-slate-200 hover:border-[#0B2A5B] text-center space-y-1 transition-colors">
              <FlaskConical className="w-6 h-6 text-emerald-600 mx-auto" />
              <div className="text-xs font-bold text-[#0B2A5B]">Testing Facilities</div>
              <div className="text-[11px] text-slate-500">UTM & AI Clusters</div>
            </Link>

            <Link href="/projects" className="p-4 bg-white rounded-xl border border-slate-200 hover:border-[#0B2A5B] text-center space-y-1 transition-colors">
              <BookMarked className="w-6 h-6 text-blue-600 mx-auto" />
              <div className="text-xs font-bold text-[#0B2A5B]">Funded Grants</div>
              <div className="text-[11px] text-slate-500">VGST & AICTE Projects</div>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
