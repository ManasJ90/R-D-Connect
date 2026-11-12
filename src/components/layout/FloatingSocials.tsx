'use client';

import React from 'react';

export const FloatingSocials: React.FC = () => {
  const socials = [
    { name: 'Facebook', href: 'https://facebook.com', bg: 'bg-[#1877F2]', iconText: 'fb' },
    { name: 'Instagram', href: 'https://instagram.com', bg: 'bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]', iconText: 'ig' },
    { name: 'LinkedIn', href: 'https://linkedin.com', bg: 'bg-[#0077B5]', iconText: 'in' },
    { name: 'YouTube', href: 'https://youtube.com', bg: 'bg-[#FF0000]', iconText: 'yt' },
  ];

  return (
    <div className="fixed left-0 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col shadow-lg rounded-r-md overflow-hidden no-print">
      {socials.map((s) => (
        <a
          key={s.name}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          title={`Follow KSSEM on ${s.name}`}
          className={`${s.bg} text-white w-9 h-9 flex items-center justify-center font-bold text-xs uppercase hover:w-11 transition-all duration-200 shadow-inner`}
        >
          {s.iconText}
        </a>
      ))}
    </div>
  );
};
