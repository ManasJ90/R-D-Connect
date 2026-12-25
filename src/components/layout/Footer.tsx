'use client';

import React from 'react';
import Link from 'next/link';
import { INSTITUTION_CONTACT } from '@/lib/institution-contact';
import { 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink, 
  Lock, 
  Building, 
  FileText, 
  Award, 
  BookOpen, 
  ShieldCheck 
} from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#071B3B] text-slate-300 pt-14 pb-8 border-t-4 border-[#F5B800] no-print">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-slate-700/60">
          {/* Col 1: Institutional Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0B2A5B] to-[#5A0A0F] p-1 flex items-center justify-center text-white ring-2 ring-[#F5B800]">
                <span className="font-cinzel text-xs font-bold text-amber-300">KSSEM</span>
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-[#F5B800] tracking-widest font-cinzel">
                  R&D CONNECT
                </div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wide leading-tight">
                  K. S. School of Engineering and Management
                </h3>
                <p className="text-[11px] text-amber-300/90 font-medium">Kammavari Sangham (R) 1952</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Approved by AICTE New Delhi, Affiliated to VTU Belagavi, Accredited by NAAC & NBA. Committed to fostering high-impact interdisciplinary academic research, patents, and industrial technology transfers.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <div><strong className="text-slate-200">College Code (CET/KEA):</strong> E180</div>
              <div><strong className="text-slate-200">COMED-K Code:</strong> 116</div>
            </div>
          </div>

          {/* Col 2: Research Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-serif text-sm font-bold uppercase tracking-wider border-b border-amber-400/40 pb-1.5 inline-block">
              R&D Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> R&D Cell Vision & Objectives
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> Funded Research Projects (VGST & AICTE)
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> Specialized Laboratories & UTM
                </Link>
              </li>
              <li>
                <Link href="/publications" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> Scopus & WoS Indexed Papers
                </Link>
              </li>
              <li>
                <Link href="/patents" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> Patents & Intellectual Property (IPR)
                </Link>
              </li>
              <li>
                <Link href="/mous" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> Industry MoUs & Collaborations
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Department Sub-Portals */}
          <div className="space-y-3">
            <h4 className="text-white font-serif text-sm font-bold uppercase tracking-wider border-b border-amber-400/40 pb-1.5 inline-block">
              Department Portals
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/departments/cse" className="hover:text-amber-300 transition-colors">
                  • Computer Science & Engineering
                </Link>
              </li>
              <li>
                <Link href="/departments/aids" className="hover:text-amber-300 transition-colors">
                  • AI & Data Science
                </Link>
              </li>
              <li>
                <Link href="/departments/csbs" className="hover:text-amber-300 transition-colors">
                  • Computer Science & Business Systems
                </Link>
              </li>
              <li>
                <Link href="/departments/civil" className="hover:text-amber-300 transition-colors">
                  • Civil Engineering & Structural Lab
                </Link>
              </li>
              <li>
                <Link href="/departments/mechanical" className="hover:text-amber-300 transition-colors">
                  • Mechanical Engineering & Robotics
                </Link>
              </li>
              <li>
                <Link href="/departments/ece" className="hover:text-amber-300 transition-colors">
                  • Electronics & Communication Engg
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Institutional Address & Direct Desk */}
          <div className="space-y-3">
            <h4 className="text-white font-serif text-sm font-bold uppercase tracking-wider border-b border-amber-400/40 pb-1.5 inline-block">
              Campus & R&D Desk
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F5B800] flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  #15, Mallasandra, Off Kanakapura Road, Bengaluru - 560109, Karnataka, India
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F5B800] flex-shrink-0" />
                <div className="flex flex-col">
                  {INSTITUTION_CONTACT.mobiles.map(mobile => <a key={mobile.href} href={mobile.href} className="hover:text-amber-300">{mobile.display}</a>)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#F5B800] flex-shrink-0" />
                <a href={`mailto:${INSTITUTION_CONTACT.email}`} className="hover:text-amber-300">
                  {INSTITUTION_CONTACT.email}
                </a>
              </div>
              <a href={INSTITUTION_CONTACT.websiteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-amber-300">
                {INSTITUTION_CONTACT.website} <ExternalLink className="w-3 h-3" />
              </a>
              <div className="pt-2">
                <Link 
                  href="/rd/contact"
                  className="inline-flex items-center gap-1.5 bg-[#A81F24] hover:bg-[#8B1117] text-white px-3 py-1.5 rounded text-xs font-semibold shadow transition-colors"
                >
                  Submit Inquiry to R&D Cell →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with discreet Faculty / Staff Login */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            <p>© {new Date().getFullYear()} R&D Connect sample website.</p>
            <p className="mt-1 text-amber-200">This is a sample website and is not the official KSSEM website.</p>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-slate-200 transition-colors">
              Campus Map
            </Link>
            <Link href="/search" className="hover:text-slate-200 transition-colors">
              Universal Search
            </Link>

            {/* Discreet Faculty / Staff Login Anchor */}
            <Link 
              href="/login" 
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-amber-300 transition-colors border border-slate-700 hover:border-amber-400/50 px-2.5 py-1 rounded text-[11px]"
              title="Discreet portal for authorized faculty, lab technicians, and admin access"
            >
              <Lock className="w-3 h-3 text-[#F5B800]" />
              <span>Faculty / Admin Access</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
