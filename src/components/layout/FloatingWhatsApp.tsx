'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-6 left-6 z-30 no-print">
      <a
        href="https://wa.me/918028425012?text=Hello%20KSSEM%20R%26D%20Cell"
        target="_blank"
        rel="noopener noreferrer"
        title="Chat with KSSEM R&D Support on WhatsApp"
        className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-3.5 py-2.5 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 group"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap text-xs font-semibold">
          R&D Helpdesk
        </span>
      </a>
    </div>
  );
};
