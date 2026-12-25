'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  Users, 
  Mail, 
  Phone, 
  MapPin, 
  Award, 
  Printer, 
  BookOpen, 
  ExternalLink, 
  GraduationCap, 
  FileText, 
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { Faculty, Department, Publication, Project, Patent } from '@/types/database';
import { triggerPrint } from '@/lib/utils';

export default function FacultyProfilePage() {
  const params = useParams();
  const id = (params?.id as string) || '';

  const [faculty, setFaculty] = useState<Faculty | null>(null);
  const [department, setDepartment] = useState<Department | null>(null);
  const [publications, setPublications] = useState<Publication[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [patents, setPatents] = useState<Patent[]>([]);

  useEffect(() => {
    if (!id) return;
    const fac = StorageService.getFacultyById(id);
    if (fac) {
      setFaculty(fac);
      const dep = StorageService.getDepartments().find(d => d.id === fac.department_id);
      if (dep) setDepartment(dep);

      setPublications(StorageService.getPublications().filter(p => p.faculty_id === fac.id || (!p.faculty_id && !!fac.department_id && p.department_id === fac.department_id)));
      setProjects(StorageService.getProjects().filter(pr => pr.principal_investigator_id === fac.id || pr.principal_investigator_name.toLowerCase().includes(fac.name.toLowerCase())));
      setPatents(StorageService.getPatents().filter(pt => pt.faculty_id === fac.id || pt.inventors.some(inv => inv.toLowerCase().includes(fac.name.toLowerCase()))));
    }
  }, [id]);

  if (!faculty) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] py-20 px-4 text-center">
        <div className="max-w-md mx-auto bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <Users className="w-12 h-12 text-[#A81F24] mx-auto" />
          <h2 className="text-xl font-bold text-[#0B2A5B]">Faculty Profile Not Found</h2>
          <p className="text-xs text-slate-600">
            The requested faculty record does not exist or has not yet been registered in the database.
          </p>
          <Link
            href="/faculty"
            className="inline-block bg-[#0B2A5B] text-white px-5 py-2 rounded text-xs font-semibold"
          >
            ← Back to Faculty Directory
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-5xl mx-auto px-4 space-y-6">
        {/* Navigation / Action Bar */}
        <div className="flex items-center justify-between no-print border-b border-slate-200 pb-4">
          <Link
            href="/faculty"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2A5B] hover:text-[#A81F24]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Faculty</span>
          </Link>

          <button
            onClick={triggerPrint}
            className="inline-flex items-center gap-1.5 bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-4 py-2 rounded-md text-xs font-semibold shadow transition-colors"
          >
            <Printer className="w-4 h-4 text-amber-300" />
            <span>Print / Export as PDF</span>
          </button>
        </div>

        {/* Profile Card / Header */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Dedicated Faculty Photograph Space */}
            <div className="w-28 h-28 rounded-2xl overflow-hidden bg-slate-100 border-2 border-[#0B2A5B]/20 shadow-md ring-4 ring-amber-100 flex-shrink-0 flex items-center justify-center">
              {faculty.photo_url ? (
                <img
                  src={faculty.photo_url}
                  alt={faculty.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0B2A5B] to-[#5A0A0F] text-amber-300 flex items-center justify-center font-bold text-3xl font-cinzel">
                  {faculty.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </div>
              )}
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#A81F24]/10 text-[#A81F24] font-bold text-xs px-2.5 py-0.5 rounded font-mono">
                  {department ? department.code : 'KSSEM'}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  {faculty.experience_years ? `${faculty.experience_years} Years Academic & Research Experience` : 'Academic Faculty'}
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-[#0B2A5B]">
                {faculty.name}
              </h1>

              <div className="text-sm font-semibold text-[#A81F24]">
                {faculty.designation}{department ? ` • Department of ${department.name}` : ''}
              </div>

              <p className="text-xs text-slate-600 font-medium">
                {faculty.qualification}
              </p>

              {/* Research Outbound Links Bar */}
              <div className="pt-3 flex flex-wrap gap-2 text-xs">
                {faculty.google_scholar_url && (
                  <a
                    href={faculty.google_scholar_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded font-semibold hover:bg-blue-100"
                  >
                    <span>Google Scholar</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {faculty.scopus_url && (
                  <a
                    href={faculty.scopus_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded font-semibold hover:bg-amber-100"
                  >
                    <span>Scopus Author Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {faculty.orcid_url && (
                  <a
                    href={faculty.orcid_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded font-semibold hover:bg-emerald-100"
                  >
                    <span>ORCID ID</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {faculty.irins_url && (
                  <a
                    href={faculty.irins_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 bg-purple-50 text-purple-800 border border-purple-200 px-3 py-1 rounded font-semibold hover:bg-purple-100"
                  >
                    <span>IRINS Infonet</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Contact and Bio Details */}
          <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#A81F24]" />
              <span className="font-semibold">Email:</span>
              {faculty.email ? (
                <a href={`mailto:${faculty.email}`} className="text-[#0B2A5B] hover:underline">{faculty.email}</a>
              ) : <span>Not specified</span>}
            </div>
            {faculty.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#A81F24]" />
                <span className="font-semibold">Desk / Phone:</span>
                <span>{faculty.phone}</span>
              </div>
            )}
          </div>
        </div>

        {/* Biography & Specialization */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-4">
          <h2 className="text-lg font-bold font-heading text-[#0B2A5B] border-b border-slate-100 pb-2">
            Research Specialization & Interests
          </h2>

          <div className="text-xs text-slate-700 space-y-3">
            {!faculty.research_interests?.length && <div>
              <strong className="text-slate-900 block mb-1">Primary Specialization:</strong>
              <p className="bg-slate-50 p-3 rounded-lg border border-slate-200">{faculty.specialization || 'Not specified'}</p>
            </div>}

            {faculty.research_interests && faculty.research_interests.length > 0 && (
              <div>
                <strong className="text-slate-900 block mb-1.5">Research Specialties</strong>
                <div className="flex flex-wrap gap-1.5">
                  {faculty.research_interests.map((ri, i) => (
                    <span key={i} className="bg-slate-100 text-slate-800 px-3 py-1 rounded text-xs font-medium">
                      {ri}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {faculty.bio && (
              <div className="pt-2">
                <strong className="text-slate-900 block mb-1">Biography & Scholarly Profile:</strong>
                <p className="text-slate-600 leading-relaxed">{faculty.bio}</p>
              </div>
            )}
          </div>
        </div>

        {/* Publications Track Record */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h2 className="text-lg font-bold font-heading text-[#0B2A5B]">
              Publications & Research Documents ({publications.length})
            </h2>
            <span className="text-[11px] text-slate-400 font-mono">Scopus / WoS / UGC Care</span>
          </div>

          {publications.length === 0 ? (
            <p className="text-xs text-slate-500 py-4 italic">
              No publications currently linked to this profile. Publications are synchronized through Department R&D coordinators.
            </p>
          ) : (
            <div className="space-y-3">
              {publications.map((pub) => (
                <div key={pub.id} className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      {pub.document_type === 'research_document' ? 'Research document' : pub.indexing}
                    </span>
                    <span className="text-slate-400 font-mono">{pub.year}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900">{pub.title}</h4>
                  <div className="text-[11px] text-slate-600">
                    <em>{pub.journal_name}</em> {pub.doi && `• DOI: ${pub.doi}`}
                  </div>
                  {pub.pdf_url && <a href={pub.pdf_url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-[#A81F24] hover:underline">View PDF</a>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
