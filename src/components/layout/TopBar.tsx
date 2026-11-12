'use client';

import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export const TopBar: React.FC = () => {
  return (
    <div className="bg-[#5A0A0F] text-white text-xs py-2 px-4 border-b border-red-900/40 no-print">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        <div className="font-semibold tracking-widest uppercase font-cinzel text-amber-200 text-center md:text-left">
          Kammavari Sangham (R) 1952 • K. S. Group of Institutions
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4 text-gray-200 text-[11px]">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#F5B800]" />
            Off Kanakapura Road, Bengaluru
          </span>
          <span className="hidden sm:inline text-red-300">|</span>
          <a href="tel:+918028425012" className="flex items-center gap-1 hover:text-white transition-colors">
            <Phone className="w-3.5 h-3.5 text-[#F5B800]" />
            +91 80 2842 5012
          </a>
          <span className="hidden sm:inline text-red-300">|</span>
          <a href="mailto:rd@kssem.edu.in" className="flex items-center gap-1 hover:text-white transition-colors">
            <Mail className="w-3.5 h-3.5 text-[#F5B800]" />
            rd@kssem.edu.in
          </a>
        </div>
      </div>
    </div>
  );
};
