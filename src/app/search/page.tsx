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
import { departmentSoftware, labSoftware, matchesSoftware } from '@/lib/lab-software';
import { equipmentInDepartment } from '@/lib/initial-equipment';
import { STUDENT_PROJECTS } from '@/lib/student-projects';
import { StorageService } from '@/lib/storage';
import { FacultySearchInput } from '@/components/FacultySearchInput';
import { Faculty, Equipment, Lab, Project, Publication, Patent, Department } from '@/types/database';

export default function UniversalSearchPage() {
  const [query, setQuery] = useState('');
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [labs, setLabs] = useState<Lab[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [publications, setPublications] = useState<Publication[]>([]);
  const [patents, setPatents] = useState<Patent[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    setFaculty(StorageService.getFaculty());
    setEquipment(StorageService.getEquipment());
    setLabs(StorageService.getLabs());
    setProjects(StorageService.getProjects());
    setPublications(StorageService.getPublications());
    setPatents(StorageService.getPatents());
    setDepartments(StorageService.getDepartments());
  }, []);

  const q = query.toLowerCase().trim();

  const matchingFaculty = q ? faculty.filter(f => matchesFaculty(f, q)) : [];
  const matchingStudentProjects = q ? STUDENT_PROJECTS.filter(p => p.title.toLowerCase().includes(q)) : [];
  const matchingLabs = q ? labs.filter(lab =>
    [lab.name, lab.description, lab.location, lab.room_number || '', lab.floor || '',
      departments.find(d => d.id === lab.department_id)?.name || '']
      .some(value => value.toLowerCase().includes(q)) || matchesSoftware(labSoftware(lab), q)
  ) : [];

  const matchingEquipment = q ? equipment.filter(e => 
    e.name.toLowerCase().includes(q) ||
    e.model_make.toLowerCase().includes(q) ||
    e.specifications.toLowerCase().includes(q) ||
    e.location.toLowerCase().includes(q) ||
    departments.some(d => equipmentInDepartment(e, d.id) && (d.name + ' ' + d.code).toLowerCase().includes(q))
  ) : [];

  const matchingSoftwareDepartments = q ? departments.filter(d => matchesSoftware(departmentSoftware(d.id), q)) : [];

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

  const totalResults = matchingFaculty.length + matchingLabs.length + matchingEquipment.length + matchingSoftwareDepartments.length + matchingProjects.length + matchingStudentProjects.length + matchingPubs.length + matchingPatents.length;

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

              {matchingLabs.length > 0 && (
                <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="text-sm font-bold text-[#0B2A5B]">Laboratories ({matchingLabs.length})</h2>
                  {matchingLabs.map(lab => (
                    <Link key={lab.id} href={`/facilities/labs/${lab.id}`}
                      className="flex items-center gap-3 rounded-lg p-2 hover:bg-slate-50">
                      {lab.photo_url && <img src={lab.photo_url} alt="" className="h-12 w-16 rounded object-cover" />}
                      <span>
                        <span className="block text-sm font-semibold text-[#0B2A5B]">{lab.name}</span>
                        <span className="text-xs text-slate-500">
                          {departments.find(d => d.id === lab.department_id)?.name}
                          {lab.room_number ? ` · Room ${lab.room_number}` : ''}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              )}

              {matchingSoftwareDepartments.length > 0 && (
                <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="text-sm font-bold text-[#0B2A5B]">Lab software</h2>
                  {matchingSoftwareDepartments.map(d => (
                    <Link key={d.id} href={`/facilities?department=${d.id}#software-${d.id}`}
                      className="block rounded-lg p-2 text-sm font-semibold text-[#A81F24] hover:bg-slate-50">
                      {d.name} · {departmentSoftware(d.id).filter(name => matchesSoftware([name], q)).join(', ')} →
                    </Link>
                  ))}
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

              {matchingStudentProjects.length > 0 && (
                <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="text-sm font-bold text-[#0B2A5B]">Student Projects ({matchingStudentProjects.length})</h2>
                  {matchingStudentProjects.map(project => (
                    <Link key={project.id} href="/publications#student-projects" className="block rounded-lg p-2 hover:bg-slate-50">
                      <span className="block text-sm font-semibold text-[#0B2A5B]">{project.title}{project.title_cropped ? ' …' : ''}</span>
                      <span className="text-xs text-slate-500">{departments.find(d => d.id === project.department_id)?.name}</span>
                    </Link>
                  ))}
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
