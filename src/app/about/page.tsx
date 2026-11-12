'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Award, 
  BookOpen, 
  ShieldCheck, 
  Target, 
  Lightbulb, 
  CheckCircle2, 
  Building2, 
  Users, 
  FileText 
} from 'lucide-react';

export default function AboutRDPage() {
  const objectives = [
    'Promote interdisciplinary research culture among faculty and postgraduate/undergraduate scholars.',
    'Provide institutional seed funding for innovative proof-of-concept student and faculty prototypes.',
    'Facilitate submission of competitive research grant proposals to AICTE, DST, SERB, DRDO, and VGST.',
    'Provide comprehensive technical and financial support for patent prior-art searches and patent filing through the IPR Cell.',
    'Foster industry-academia tie-ups through signed MoUs, consultancy services, and live research problems.',
    'Ensure publication in high-impact international journals indexed in Scopus and Web of Science (WoS).'
  ];

  const committeeMembers = [
    { role: 'Chairman', name: 'Dr. K. Rama Narasimha', title: 'Principal & Director, KSSEM' },
    { role: 'Convener / Dean (R&D)', name: 'Dr. Venkataramana K.', title: 'Professor & Head, CSE' },
    { role: 'Member (Circuits & Systems)', name: 'Dr. Girish P.', title: 'Professor & Head, ECE' },
    { role: 'Member (Infrastructure & Materials)', name: 'Dr. C. Vasudev', title: 'Professor & Head, Civil' },
    { role: 'Member (Mechanical & Manufacturing)', name: 'Dr. Balaji K.', title: 'Professor & Head, Mechanical' },
    { role: 'Member (Data Intelligence)', name: 'Dr. S. Radhika', title: 'Associate Professor & HOD, AI&DS' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        {/* Header */}
        <div className="border-b border-slate-200 pb-6">
          <div className="text-xs font-semibold text-[#A81F24] uppercase tracking-wider mb-2">
            Institutional Research Framework
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold font-heading text-[#0B2A5B]">
            About the Research & Development Cell
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
            The Research & Development (R&D) Cell at K. S. School of Engineering and Management (KSSEM) serves as the central catalyst for scientific exploration, technological innovation, sponsored research, and intellectual property protection.
          </p>
        </div>

        {/* Vision & Objectives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#A81F24] uppercase tracking-wider">
              <Target className="w-4 h-4 text-[#F5B800]" />
              <span>Vision of R&D Cell</span>
            </div>
            <h2 className="text-xl font-bold font-heading text-[#0B2A5B]">
              Inspiring Excellence in Applied Science & Technology
            </h2>
            <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
              To be recognized as a premier center of transformative engineering research, generating sustainable technologies, patented solutions, and skilled scholars capable of meeting national technological imperatives.
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0B2A5B] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Accreditation Alignment</span>
            </div>
            <h2 className="text-xl font-bold font-heading text-[#0B2A5B]">
              Rigorous Academic Governance
            </h2>
            <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
              Approved by AICTE New Delhi, Affiliated to Visvesvaraya Technological University (VTU) Belagavi, and Accredited by NAAC & NBA. Our VTU-recognized research centers rigorously adhere to VTU Ph.D. regulations and ethical research guidelines.
            </p>
          </div>
        </div>

        {/* Core R&D Objectives */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold font-heading text-[#0B2A5B]">
            Strategic Objectives of the Cell
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {objectives.map((obj, i) => (
              <div key={i} className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-slate-700 leading-relaxed font-medium">{obj}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Institutional Research Advisory Committee */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <div className="text-xs font-bold text-[#A81F24] uppercase tracking-wider">Governance</div>
              <h2 className="text-xl font-bold font-heading text-[#0B2A5B]">
                Research Advisory & Review Committee
              </h2>
            </div>
            <span className="text-xs text-slate-500">Constituted under KSSEM Academic Council</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {committeeMembers.map((cm, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#A81F24] font-mono">{cm.role}</span>
                <h4 className="text-sm font-bold text-[#0B2A5B]">{cm.name}</h4>
                <p className="text-xs text-slate-600">{cm.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
