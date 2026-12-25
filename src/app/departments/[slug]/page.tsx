'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  Building2, 
  Users, 
  Compass, 
  FlaskConical, 
  BookMarked, 
  FileText, 
  Award, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink,
  ChevronRight,
  MessageSquare,
  AlertCircle,
  FileSpreadsheet,
  CheckCircle,
  Layers,
  Sparkles
} from 'lucide-react';
import { DepartmentHeads } from '@/components/DepartmentHeads';
import { LabCard } from '@/components/LabCard';
import { SoftwareList } from '@/components/SoftwareList';
import { departmentSoftware } from '@/lib/lab-software';
import { equipmentInDepartment } from '@/lib/initial-equipment';
import { StorageService } from '@/lib/storage';
import { FacultySearchInput } from '@/components/FacultySearchInput';
import { matchesFaculty } from '@/lib/faculty-search';
import { 
  Department, 
  Faculty, 
  Lab, 
  Equipment, 
  Project, 
  Publication, 
  Patent 
} from '@/types/database';

export default function DepartmentSubPortalPage() {
  const params = useParams();
  const slug = (params?.slug as string) || '';

  const [dept, setDept] = useState<Department | null>(null);
  const [activeTab, setActiveTab] = useState<
    'about' | 'vision' | 'faculty' | 'thrust' | 'labs' | 'projects' | 'patents' | 'contact'
  >('about');

  const [facultyQuery, setFacultyQuery] = useState('');

  // Filtered collections
  const [facultyList, setFacultyList] = useState<Faculty[]>([]);
  const [labList, setLabList] = useState<Lab[]>([]);
  const [equipmentList, setEquipmentList] = useState<Equipment[]>([]);
  const [projectList, setProjectList] = useState<Project[]>([]);
  const [publicationList, setPublicationList] = useState<Publication[]>([]);
  const [patentList, setPatentList] = useState<Patent[]>([]);

  useEffect(() => {
    if (!slug) return;
    setFacultyQuery('');
    const currentDept = StorageService.getDepartmentBySlug(slug);
    if (currentDept) {
      setDept(currentDept);
      setFacultyList(StorageService.getFaculty().filter(f => f.department_id === currentDept.id));
      setLabList(StorageService.getLabs().filter(l => l.department_id === currentDept.id));
      setEquipmentList(StorageService.getEquipment().filter(e => equipmentInDepartment(e, currentDept.id)));
      setProjectList(StorageService.getProjects().filter(p => p.department_id === currentDept.id));
      setPublicationList(StorageService.getPublications().filter(pb => pb.department_id === currentDept.id));
      setPatentList(StorageService.getPatents().filter(pt => pt.department_id === currentDept.id));
    }
  }, [slug]);

  if (!dept) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] py-20 px-4 text-center">
        <div className="max-w-md mx-auto bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <Building2 className="w-12 h-12 text-[#A81F24] mx-auto" />
          <h2 className="text-xl font-bold text-[#0B2A5B]">Department Not Found</h2>
          <p className="text-xs text-slate-600">
            The requested department portal &quot;{slug}&quot; is not registered or is currently inactive.
          </p>
          <Link
            href="/departments"
            className="inline-block bg-[#0B2A5B] text-white px-5 py-2 rounded text-xs font-semibold"
          >
            ← Back to All Departments
          </Link>
        </div>
      </div>
    );
  }

  const TABS = [
    { id: 'about', label: 'About & HOD Message', icon: MessageSquare },
    { id: 'vision', label: 'Vision & Mission', icon: Compass },
    { id: 'faculty', label: `Faculty Directory (${facultyList.length})`, icon: Users },
    { id: 'thrust', label: 'Research Areas & Thrust', icon: Layers },
    { id: 'labs', label: `Labs & Equipment (${labList.length + equipmentList.length})`, icon: FlaskConical },
    { id: 'projects', label: `Projects & Publications (${projectList.length + publicationList.length})`, icon: BookMarked },
    { id: 'patents', label: `Patents & Achievements (${patentList.length})`, icon: Award },
    { id: 'contact', label: 'Gallery & Contact', icon: Mail },
  ] as const;

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      {/* Department Branded Banner Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0B2A5B] via-[#5A0A0F] to-[#071B3B] text-white py-12 px-4 shadow-md">
        <img
          src={dept.banner_url || '/images/kssem-campus-wide.jpg'}
          alt={`${dept.name} Campus Banner`}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative max-w-7xl mx-auto space-y-3">
          <div className="flex items-center gap-2 text-xs text-amber-300 font-bold uppercase tracking-wider">
            <Link href="/departments" className="hover:underline">Departments</Link>
            <span>/</span>
            <span className="text-white font-mono bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded">{dept.code}</span>
          </div>

          <h1 className="text-2xl md:text-4xl font-extrabold font-heading text-white">
            Department of {dept.name}
          </h1>

          <p className="text-xs md:text-sm text-slate-200 max-w-3xl leading-relaxed">
            Autonomous R&D Sub-Portal: Research publications, faculty credentials, specialized labs, funded grants, and industry collaborations.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sub-Navigation Sidebar (BMSCE Academic Style) */}
          <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm p-3 sticky top-20">
            <div className="text-[11px] font-bold text-[#A81F24] uppercase tracking-wider px-3 py-2 border-b border-slate-100 mb-2">
              Sub-Portal Navigation
            </div>

            <nav className="space-y-1">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full text-left flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#0B2A5B] text-[#F5B800] shadow-xs'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#0B2A5B]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-[#F5B800]' : 'text-slate-400'}`} />
                    <span className="truncate">{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 pt-4 border-t border-slate-100 px-2 text-xs space-y-2">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Head of Department</div>
              <DepartmentHeads department={dept} />
            </div>
          </div>

          {/* Tab Content Display */}
          <div className="lg:col-span-9 bg-white rounded-xl border border-slate-200 shadow-sm p-6 md:p-8 min-h-[480px]">
            {/* 1. About & HOD Message */}
            {activeTab === 'about' && (
              <div className="space-y-6">
                <div>
                  <div className="text-xs font-bold text-[#A81F24] uppercase tracking-wider mb-1">
                    Department Overview
                  </div>
                  <h2 className="text-2xl font-bold font-heading text-[#0B2A5B]">
                    About Department of {dept.name}
                  </h2>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-[#0B2A5B]">Head of Department</h3>
                  <DepartmentHeads department={dept} large />
                  {dept.hod_message && (
                    <blockquote className="text-sm text-slate-700 italic leading-relaxed">
                      &quot;{dept.hod_message}&quot;
                    </blockquote>
                  )}
                </div>

                <div className="space-y-3">
                  <h3 className="text-base font-bold text-[#0B2A5B]">Academic & Research Overview</h3>
                  <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                    The Department of {dept.name} at KSSEM offers modern undergraduate and postgraduate programs affiliated to VTU Belagavi. The department emphasizes research-led pedagogy, technical hackathons, industry-certified workshops, and collaborative faculty publications in peer-reviewed journals.
                  </p>
                </div>
              </div>
            )}

            {/* 2. Vision & Mission */}
            {activeTab === 'vision' && (
              <div className="space-y-6">
                <div>
                  <div className="text-xs font-bold text-[#A81F24] uppercase tracking-wider mb-1">
                    Core Mandate
                  </div>
                  <h2 className="text-2xl font-bold font-heading text-[#0B2A5B]">
                    Vision & Mission
                  </h2>
                </div>

                <div className="bg-amber-50/50 p-6 rounded-xl border border-amber-200 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A81F24]">
                    <Sparkles className="w-4 h-4 text-[#F5B800]" />
                    <span>Department Vision</span>
                  </div>
                  <p className="text-sm text-slate-800 leading-relaxed font-medium">
                    {dept.vision}
                  </p>
                </div>

                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B2A5B]">
                    <CheckCircle className="w-4 h-4 text-[#0B2A5B]" />
                    <span>Department Mission</span>
                  </div>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {dept.mission}
                  </p>
                </div>
              </div>
            )}

            {/* 3. Faculty Directory (Filtered) */}
            {activeTab === 'faculty' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div>
                    <div className="text-xs font-bold text-[#A81F24] uppercase tracking-wider">
                      Academic Staff
                    </div>
                    <h2 className="text-xl font-bold font-heading text-[#0B2A5B]">
                      {dept.code} Faculty Directory
                    </h2>
                  </div>
                  <Link
                    href="/faculty"
                    className="text-xs font-semibold text-[#0B2A5B] hover:text-[#A81F24]"
                  >
                    View Global Directory →
                  </Link>
                </div>

                {facultyList.length === 0 ? (
                  /* Graceful Empty State as explicitly specified in Phase 1 & 7 */
                  <div className="text-center py-12 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-300 space-y-3">
                    <Users className="w-10 h-10 text-slate-400 mx-auto" />
                    <h3 className="text-sm font-bold text-slate-700">No faculty registered yet</h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      Faculty members for Department of {dept.code} are currently being onboarded into the central portal directory.
                    </p>
                    <div className="pt-2">
                      <Link
                        href="/login"
                        className="text-xs text-[#0B2A5B] font-semibold hover:underline"
                      >
                        Authorized HOD / Admin Login to add faculty
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {facultyList.filter(f => matchesFaculty(f, facultyQuery)).map((fac) => (
                      <div
                        key={fac.id}
                        className="p-4 rounded-2xl border border-slate-200 hover:border-[#0B2A5B] transition-colors bg-white shadow-2xs space-y-3"
                      >
                        <div className="flex items-start gap-3.5">
                          <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0 flex items-center justify-center">
                            {fac.photo_url ? (
                              <img
                                src={fac.photo_url}
                                alt={fac.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-[#0B2A5B] to-[#5A0A0F] text-amber-300 flex items-center justify-center font-bold text-sm font-cinzel">
                                {fac.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-[#0B2A5B] text-sm leading-snug truncate">{fac.name}</h4>
                            <div className="text-xs text-[#A81F24] font-semibold">{fac.designation}</div>
                            <div className="text-[11px] text-slate-500">{fac.qualification}</div>
                          </div>
                        </div>

                        <div className="text-xs text-slate-700 pt-1 border-t border-slate-100">
                          <strong>Specialization:</strong> {fac.specialization || 'Not specified'}
                        </div>
                        <div className="pt-1 flex items-center gap-3 text-xs">
                          <Link
                            href={`/faculty/${fac.id}`}
                            className="text-[#0B2A5B] font-bold hover:underline"
                          >
                            View CV Profile →
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 4. Research Areas & Thrust Fields */}
            {activeTab === 'thrust' && (
              <div className="space-y-6">
                <div>
                  <div className="text-xs font-bold text-[#A81F24] uppercase tracking-wider mb-1">
                    Specialized Domains
                  </div>
                  <h2 className="text-2xl font-bold font-heading text-[#0B2A5B]">
                    Thrust Areas & Research Groups
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dept.thrust_areas && dept.thrust_areas.length > 0 ? (
                    dept.thrust_areas.map((ta, i) => (
                      <div key={i} className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                        <span className="text-[10px] font-bold text-amber-700 font-mono">GROUP 0{i + 1}</span>
                        <h4 className="font-bold text-sm text-[#0B2A5B]">{ta}</h4>
                        <p className="text-xs text-slate-600">
                          Dedicated student and faculty research cluster focusing on grants and publication outcomes.
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-2 text-center py-8 text-xs text-slate-500">
                      Thrust areas will be mapped during the upcoming board of studies meeting.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 5. Labs & Equipment */}
            {activeTab === 'labs' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <div className="text-xs font-bold text-[#A81F24] uppercase tracking-wider">
                      Infrastructure
                    </div>
                    <h2 className="text-xl font-bold font-heading text-[#0B2A5B]">
                      Laboratories & Specialized Equipment
                    </h2>
                  </div>
                  <Link
                      href={`/facilities?department=${dept.id}`}
                    className="text-xs font-semibold text-[#0B2A5B] hover:text-[#A81F24]"
                  >
                    All Facilities →
                  </Link>
                </div>

                  <SoftwareList software={departmentSoftware(dept.id)} />
                  {equipmentList.length === 0 && labList.length === 0 ? (
                  /* Graceful Empty State */
                  <div className="text-center py-12 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-300 space-y-3">
                    <FlaskConical className="w-10 h-10 text-slate-400 mx-auto" />
                    <h3 className="text-sm font-bold text-slate-700">No equipment or lab listed yet</h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      Lab technicians and department admins can log specialized instruments and technical specifications in the portal.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                      {labList.length > 0 && (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          {labList.map(lab => <LabCard key={lab.id} lab={lab} />)}
                        </div>
                      )}
                      {equipmentList.map((eq) => (
                      <div
                        key={eq.id}
                        className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#0B2A5B] transition-colors space-y-2"
                      >
                          {eq.photo_url && <img src={eq.photo_url} alt={eq.name} className="max-h-64 w-full rounded-lg bg-slate-100 object-contain" />}
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-[#0B2A5B] text-sm">{eq.name}</h4>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                            eq.status === 'available' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {eq.status.replace('_', ' ')}
                          </span>
                        </div>
                          {eq.model_make && <div className="text-xs text-slate-600"><strong>Make/Model:</strong> {eq.model_make}</div>}
                          {eq.specifications && <div className="text-xs text-slate-600"><strong>Specifications:</strong> {eq.specifications}</div>}
                          {eq.location && <span className="inline-block rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900">{/^[A-Z]\d{3}$/i.test(eq.location) ? `Room ${eq.location}` : eq.location}</span>}
                          {eq.booking_contact && <div className="pt-2 text-xs text-[#A81F24]"><strong>Booking Contact:</strong> {eq.booking_contact}</div>}
                          <Link href={`/facilities/${eq.id}`} className="block text-xs font-semibold text-[#A81F24] hover:underline">View equipment →</Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 6. Projects & Publications */}
            {activeTab === 'projects' && (
              <div className="space-y-6">
                <div>
                  <div className="text-xs font-bold text-[#A81F24] uppercase tracking-wider mb-1">
                    Scholarly Output
                  </div>
                  <h2 className="text-2xl font-bold font-heading text-[#0B2A5B]">
                    Funded Projects & Publications
                  </h2>
                </div>

                {projectList.length === 0 && publicationList.length === 0 ? (
                  /* Graceful Empty State */
                  <div className="text-center py-12 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-300 space-y-3">
                    <FileText className="w-10 h-10 text-slate-400 mx-auto" />
                    <h3 className="text-sm font-bold text-slate-700">No projects or publications registered yet</h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      All approved funded grants, VGST schemes, and Scopus publications for {dept.name} will be displayed here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {projectList.map((p) => (
                      <div key={p.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="text-[10px] uppercase font-bold text-[#A81F24]">Sponsored Project • {p.funding_agency}</div>
                        <h4 className="font-bold text-sm text-[#0B2A5B] mt-1">{p.title}</h4>
                        <div className="text-xs text-slate-600 mt-1">PI: {p.principal_investigator_name} • Sanctioned: {p.amount}</div>
                      </div>
                    ))}

                    {publicationList.map((pb) => (
                      <div key={pb.id} className="p-4 bg-white rounded-lg border border-slate-200">
                        <div className="text-[10px] uppercase font-bold text-emerald-700">{pb.indexing} Indexed</div>
                        <h4 className="font-bold text-xs text-slate-900 mt-1">{pb.title}</h4>
                        <div className="text-[11px] text-slate-500 mt-1">{pb.journal_name} ({pb.year})</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 7. Patents & Achievements */}
            {activeTab === 'patents' && (
              <div className="space-y-6">
                <div>
                  <div className="text-xs font-bold text-[#A81F24] uppercase tracking-wider mb-1">
                    Intellectual Property
                  </div>
                  <h2 className="text-2xl font-bold font-heading text-[#0B2A5B]">
                    Patents & Innovations
                  </h2>
                </div>

                {patentList.length === 0 ? (
                  /* Graceful Empty State */
                  <div className="text-center py-12 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-300 space-y-3">
                    <Award className="w-10 h-10 text-slate-400 mx-auto" />
                    <h3 className="text-sm font-bold text-slate-700">No patents listed yet</h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      Patent disclosures and published applications are processed through the KSSEM IPR facilitation cell.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {patentList.map((pt) => (
                      <div key={pt.id} className="p-4 bg-amber-50/40 rounded-lg border border-amber-200">
                        <span className="text-[10px] font-bold bg-[#A81F24] text-white px-2 py-0.5 rounded uppercase">
                          {pt.status}
                        </span>
                        <h4 className="font-bold text-sm text-[#0B2A5B] mt-2">{pt.title}</h4>
                        <div className="text-xs text-slate-600 mt-1">
                          App Number: {pt.application_number} • Inventors: {pt.inventors.join(', ')}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 8. Gallery & Contact */}
            {activeTab === 'contact' && (
              <div className="space-y-6">
                <div>
                  <div className="text-xs font-bold text-[#A81F24] uppercase tracking-wider mb-1">
                    Connect
                  </div>
                  <h2 className="text-2xl font-bold font-heading text-[#0B2A5B]">
                    Department Desk & Location
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                    <h3 className="font-bold text-[#0B2A5B] text-sm">HOD Office</h3>
                    <p className="text-slate-600">
                      Department of {dept.name}, Academic Block, KSSEM Campus, Off Kanakapura Road, Bengaluru.
                    </p>
                    <div className="space-y-1 pt-2">
                      <div><strong>Institutional email:</strong> <a href="mailto:principal@kssem.edu.in">principal@kssem.edu.in</a></div>
                      <div><strong>Institutional mobile:</strong> <a href="tel:+919606064188">+91-96060 64188</a> / <a href="tel:+919900710055">+91-99007 10055</a></div>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                    <h3 className="font-bold text-[#0B2A5B] text-sm">R&D Coordination Desk</h3>
                    <p className="text-slate-600">
                      For student project funding, testing requests, or consultancy inquiries:
                    </p>
                    <Link
                      href="/rd/contact"
                      className="inline-block bg-[#0B2A5B] text-white px-4 py-2 rounded font-semibold hover:bg-[#5A0A0F] transition-colors"
                    >
                      Submit Department R&D Query →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
