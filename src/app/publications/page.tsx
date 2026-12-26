'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  FileText, 
  Search, 
  Filter, 
  ExternalLink, 
  BookOpen, 
  Printer, 
  Calendar,
  Building2 
} from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { FacultySearchInput } from '@/components/FacultySearchInput';
import { Publication, Department } from '@/types/database';
import { triggerPrint } from '@/lib/utils';
import { STUDENT_PROJECTS } from '@/lib/student-projects';
import { supabase } from '@/lib/supabase';
import { FacultyResearchPortal } from '@/components/FacultyResearchPortal';

export default function PublicationsPage() {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndexing, setSelectedIndexing] = useState('ALL');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [facultySignedIn, setFacultySignedIn] = useState(false);
  const [showUpload, setShowUpload] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    const client = supabase;
    let mounted = true;
    async function checkFaculty() {
      const { data: { user } } = await client.auth.getUser();
      const profile = user ? await client.from('faculty_uploaders').select('user_id').eq('user_id', user.id).maybeSingle() : null;
      if (mounted) {
        setFacultySignedIn(Boolean(profile?.data));
        if (profile?.data && new URLSearchParams(window.location.search).get('upload') === '1') setShowUpload(true);
      }
    }
    void checkFaculty();
    const { data: { subscription } } = client.auth.onAuthStateChange(() => { setTimeout(() => void checkFaculty(), 0); });
    return () => { mounted = false; subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    const local = StorageService.getPublications();
    setPublications(local);
    setDepartments(StorageService.getDepartments());
    if (supabase) {
      const client = supabase;
      void client.from('faculty_research').select('*').order('created_at', { ascending: false })
        .then(({ data, error }) => {
          if (error || !data) return;
          const uploaded: Publication[] = data.map(row => ({
            id: row.id, title: row.title, faculty_name: row.faculty_name,
            department_id: row.department_id, journal_name: row.journal_name,
            indexing: 'Not specified',
            document_type: row.document_type === 'research_document' ? 'research_document' : undefined,
            pdf_url: client.storage.from('faculty-research').getPublicUrl(row.file_path).data.publicUrl
          }));
          setPublications([...uploaded, ...local]);
        });
    }
  }, []);

  const filteredPubs = publications.filter((pub) => {
    const matchesIndexing = selectedIndexing === 'ALL' || pub.indexing === selectedIndexing;
    const matchesDept = selectedDept === 'ALL' || pub.department_id === selectedDept;
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      pub.title.toLowerCase().includes(q) ||
      pub.journal_name.toLowerCase().includes(q) ||
      (pub.faculty_name && pub.faculty_name.toLowerCase().includes(q));
    return matchesIndexing && matchesDept && matchesSearch;
  });

  const getDeptCode = (deptId: string) => {
    const d = departments.find(dep => dep.id === deptId);
    return d ? d.code : deptId;
  };

  const matchingStudentProjects = STUDENT_PROJECTS.filter(project =>
    (selectedDept === 'ALL' || project.department_id === selectedDept) &&
    project.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6 no-print">
          <div>
            <div className="text-xs font-semibold text-[#A81F24] uppercase tracking-wider mb-2">
              Scholarly Footprint
            </div>
            <h1 className="text-3xl font-extrabold font-heading text-[#0B2A5B]">
              Publications & Research Documents
            </h1>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl">
              Browse faculty publications and research documents.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
          {facultySignedIn ? <button onClick={() => setShowUpload(!showUpload)}
            className="rounded-md bg-[#0B2A5B] px-4 py-2 text-xs font-semibold text-white">
            {showUpload ? 'Close upload form' : 'Upload research'}
          </button> : <Link href="/faculty-portal" className="rounded-md bg-[#0B2A5B] px-4 py-2 text-xs font-semibold text-white">Faculty login to upload</Link>}
          <button
            onClick={triggerPrint}
            className="inline-flex items-center gap-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-3.5 py-2 rounded-md text-xs font-semibold shadow-2xs transition-colors"
          >
            <Printer className="w-4 h-4 text-[#0B2A5B]" />
            <span>Print Publication List</span>
          </button>
          </div>
        </div>
        {facultySignedIn && showUpload && <FacultyResearchPortal embedded />}

        {/* Filter Controls */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between no-print">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <FacultySearchInput
              type="text"
              placeholder="Search by publication title, journal, or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <select
              value={selectedIndexing}
              onChange={(e) => setSelectedIndexing(e.target.value)}
              className="border border-slate-200 rounded-lg px-3 py-2 text-xs bg-white"
            >
              <option value="ALL">All Indexing</option>
              <option value="Scopus">Scopus</option>
              <option value="WoS">Web of Science</option>
              <option value="UGC Care">UGC Care</option>
              <option value="IEEE">IEEE</option>
              <option value="Not specified">Indexing not specified</option>
            </select>

            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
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

        {/* Publications List or Graceful Empty State */}
        {filteredPubs.length === 0 ? (
          <div className="text-center py-20 px-4 bg-white rounded-xl border border-dashed border-slate-300 space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
              <FileText className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-800">No publications found</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {publications.length === 0
                  ? "The portal is initialized with zero sample data as requested. Faculty can submit citations directly via the department coordinator."
                  : "No publications matching the selected filters."}
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-4 py-2 rounded-md text-xs font-semibold shadow transition-colors"
              >
                <span>Faculty Login to Add Papers</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPubs.map((pub) => (
              <div
                key={pub.id}
                className="bg-white rounded-xl border border-slate-200 shadow-xs hover:border-[#0B2A5B] transition-all p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-[#0B2A5B]/10 text-[#0B2A5B] font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                      {getDeptCode(pub.department_id)}
                    </span>
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded uppercase">
                      {pub.document_type === 'research_document' ? 'Research document' : pub.indexing}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      {pub.year || ''}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[#0B2A5B] leading-snug">
                    {pub.title}
                  </h3>

                  <div className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">{pub.faculty_name || 'KSSEM Faculty'}</span> • 
                    {pub.journal_name && <span className="italic ml-1">{pub.journal_name}</span>}
                    {pub.doi && <span className="ml-2 font-mono text-[11px] text-slate-500">DOI: {pub.doi}</span>}
                  </div>
                </div>

                {(pub.doi || pub.pdf_url) && (
                  <div className="flex-shrink-0">
                    <a
                      href={pub.pdf_url || `https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 px-3 py-1.5 rounded text-xs font-semibold"
                    >
                      <span>{pub.pdf_url ? 'View PDF' : 'View DOI'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        {matchingStudentProjects.length > 0 && selectedIndexing === 'ALL' && (
          <section id="student-projects" className="space-y-5 border-t border-slate-200 pt-8">
            <div>
              <h2 className="text-2xl font-bold font-heading text-[#0B2A5B]">Student Projects</h2>
              <p className="mt-1 text-sm text-slate-600">Projects listed by department.</p>
            </div>
            {departments.filter(d => matchingStudentProjects.some(p => p.department_id === d.id)).map(dept => (
              <div key={dept.id} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-lg font-bold text-[#0B2A5B]">{dept.name}</h3>
                <ul className="divide-y divide-slate-100">
                  {matchingStudentProjects.filter(p => p.department_id === dept.id).map(project => (
                    <li key={project.id} className="py-3">
                      <div className="text-sm font-semibold text-slate-800">{project.title}{project.title_cropped && !project.title.endsWith('…') ? '…' : ''}</div>
                      {project.title_cropped && <span className="text-xs text-slate-500">Title cropped in source</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
