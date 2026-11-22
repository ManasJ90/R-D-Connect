'use client';

import React from 'react';
import Link from 'next/link';
import { Award, BookOpen, ShieldCheck } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 py-3.5 px-4 shadow-sm no-print">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Crest & Institutional Branding */}
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-3.5 group">
            {/* High-fidelity SVG Crest for KSSEM */}
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0B2A5B] to-[#5A0A0F] p-1 shadow-md flex items-center justify-center text-white ring-2 ring-[#F5B800] flex-shrink-0">
              <div className="text-center font-bold font-cinzel leading-none">
                <span className="text-[10px] block text-amber-300">KS</span>
                <span className="text-sm font-extrabold tracking-tighter">SEM</span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-bold tracking-wider text-[#A81F24]">
                  K. S. Group of Institutions
                </span>
                <span className="text-slate-300">•</span>
                <span className="bg-[#A81F24] text-white px-2 py-0.5 rounded font-extrabold text-[10px] tracking-wider uppercase font-cinzel">
                  R&D CONNECT
                </span>
              </div>
              <h1 className="text-lg md:text-xl font-extrabold text-[#0B2A5B] tracking-tight group-hover:text-[#5A0A0F] transition-colors leading-tight">
                K. S. School of Engineering and Management
              </h1>
              <div className="text-xs font-semibold text-[#8B1117] flex items-center gap-2 mt-0.5">
                <span className="bg-[#0B2A5B] text-[#F5B800] px-2 py-0.5 rounded text-[11px] font-extrabold uppercase tracking-wide font-cinzel">
                  R&D CONNECT PORTAL
                </span>
                <span className="hidden sm:inline text-slate-400">•</span>
                <span className="text-slate-600 text-[11px] hidden sm:inline">Advancing Innovation & Applied Science</span>
              </div>
            </div>
          </Link>
        </div>

        {/* Right Accreditations & Badges */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 text-xs">
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded text-slate-700 shadow-2xs">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <div className="text-left leading-tight">
              <span className="font-bold block text-[10px] text-slate-900">AICTE APPROVED</span>
              <span className="text-[9px] text-slate-500">New Delhi</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded text-slate-700 shadow-2xs">
            <BookOpen className="w-4 h-4 text-[#0B2A5B]" />
            <div className="text-left leading-tight">
              <span className="font-bold block text-[10px] text-slate-900">VTU AFFILIATED</span>
              <span className="text-[9px] text-slate-500">Belagavi, Karnataka</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-2.5 py-1.5 rounded text-amber-900 shadow-2xs">
            <Award className="w-4 h-4 text-[#A81F24]" />
            <div className="text-left leading-tight">
              <span className="font-bold block text-[10px] text-[#A81F24]">NAAC & NBA ACCREDITED</span>
              <span className="text-[9px] text-amber-800">CSE • ECE • ME • CV</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
