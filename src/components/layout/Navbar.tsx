'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  Search, 
  ChevronDown, 
  FlaskConical, 
  Users, 
  FileText, 
  Building2, 
  Home, 
  BookMarked, 
  Info,
  PhoneCall,
  LogIn
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'About R&D', href: '/about', icon: Info },
  { 
    label: 'Departments', 
    href: '/departments',
    icon: Building2,
    dropdown: [
      { label: 'Computer Science & Engg (CSE)', href: '/departments/cse' },
      { label: 'AI & Data Science (AI&DS)', href: '/departments/aids' },
      { label: 'Computer Science & Business (CSBS)', href: '/departments/csbs' },
      { label: 'Civil Engineering (Civil)', href: '/departments/civil' },
      { label: 'Mechanical Engineering (ME)', href: '/departments/mechanical' },
      { label: 'Electronics & Comm (ECE)', href: '/departments/ece' },
      { label: 'Applied Science (AS)', href: '/departments/applied-science' },
      { label: 'Chemistry', href: '/departments/chemistry' },
      { label: 'Physics', href: '/departments/physics' },
      { label: 'All Department Sub-Portals →', href: '/departments' },
    ]
  },
  { label: 'Faculty Directory', href: '/faculty', icon: Users },
  { label: 'Facilities & Labs', href: '/facilities', icon: FlaskConical },
  { label: 'Funded Projects', href: '/projects', icon: BookMarked },
  { label: 'Publications', href: '/publications', icon: FileText },
  { label: 'R&D Desk', href: '/rd/contact', icon: PhoneCall },
  { label: 'Faculty Login', href: '/faculty-portal', icon: LogIn },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [deptDropdownOpen, setDeptDropdownOpen] = useState(false);
  const [allTabsOpen, setAllTabsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <nav className="sticky top-0 z-40 bg-[#0B2A5B] text-white shadow-md border-b-2 border-[#F5B800] no-print">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-13">
          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              if (item.dropdown) {
                return (
                  <div 
                    key={item.label}
                    className="relative group"
                    onMouseEnter={() => setDeptDropdownOpen(true)}
                    onMouseLeave={() => setDeptDropdownOpen(false)}
                  >
                    <Link
                      href={item.href}
                      className={`flex items-center gap-1 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded transition-all duration-150 ${
                        active 
                          ? 'bg-[#5A0A0F] text-[#F5B800] border-b-2 border-[#F5B800]' 
                          : 'text-slate-100 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-amber-300 group-hover:rotate-180 transition-transform" />
                    </Link>

                    {/* Department Dropdown Menu */}
                    <div className="absolute left-0 top-full pt-1 hidden group-hover:block w-72 z-50">
                      <div className="bg-white rounded-md shadow-xl py-2 border border-slate-200 text-slate-800">
                        <div className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-widest text-[#A81F24] border-b border-slate-100">
                          Active Academic Departments
                        </div>
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B2A5B] transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 text-xs font-bold uppercase tracking-wider rounded transition-all duration-150 ${
                    active 
                      ? 'bg-[#5A0A0F] text-[#F5B800] border-b-2 border-[#F5B800]' 
                      : 'text-slate-100 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Quick Universal Search & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <button type="button" onClick={() => setAllTabsOpen(!allTabsOpen)} aria-expanded={allTabsOpen}
                aria-label="All website tabs" className="rounded-full p-2 text-amber-200 hover:bg-white/10">
                <Menu className="w-5 h-5" />
              </button>
              {allTabsOpen && <div className="absolute right-0 top-full z-50 mt-2 max-h-[70vh] w-64 overflow-y-auto rounded-xl border bg-white p-2 text-slate-800 shadow-xl">
                {NAV_ITEMS.map(item => <div key={item.href}>
                  <Link href={item.href} onClick={() => setAllTabsOpen(false)} className="block rounded px-3 py-2 text-sm font-semibold hover:bg-slate-100">{item.label}</Link>
                  {item.dropdown?.slice(0, -1).map(sub => <Link key={sub.href} href={sub.href} onClick={() => setAllTabsOpen(false)}
                    className="block rounded py-1 pl-6 pr-2 text-xs hover:bg-slate-100">{sub.label}</Link>)}
                </div>)}
                <Link href="/search" onClick={() => setAllTabsOpen(false)} className="block px-3 py-2 text-sm">Universal Search</Link>
              </div>}
            </div>
            <Link
              href="/search"
              aria-label="Search R&D Portal"
              className="flex items-center gap-1.5 bg-black/20 hover:bg-black/40 text-amber-200 px-3 py-1.5 rounded-full text-xs font-medium border border-amber-300/30 transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Universal Search</span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-amber-300 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#071B3B] border-t border-slate-700 px-4 pt-3 pb-6 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <div key={item.label} className="border-b border-slate-800/80 pb-1">
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2 text-sm font-semibold rounded ${
                    active ? 'text-[#F5B800] bg-white/10' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#F5B800]" />
                  <span>{item.label}</span>
                </Link>

                {item.dropdown && (
                  <div className="pl-8 space-y-1 py-1">
                    {item.dropdown.slice(0, -1).map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1 text-xs text-slate-300 hover:text-white"
                      >
                        • {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </nav>
  );
};
