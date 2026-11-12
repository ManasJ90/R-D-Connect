'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  FlaskConical, 
  BookMarked, 
  MessageSquare, 
  FileSpreadsheet, 
  History, 
  LogOut, 
  ShieldCheck, 
  Home, 
  RefreshCw,
  Sparkles,
  Trash2,
  Camera
} from 'lucide-react';
import { StorageService } from '@/lib/storage';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<{ name: string; role: string; email: string } | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('kssem_auth_user');
      if (stored) {
        try {
          setCurrentUser(JSON.parse(stored));
        } catch (e) {
          setCurrentUser({ name: 'Administrator', role: 'super_admin', email: 'admin@kssem.edu.in' });
        }
      } else {
        setCurrentUser({ name: 'Administrator', role: 'super_admin', email: 'admin@kssem.edu.in' });
      }
    }
  }, []);

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('kssem_auth_user');
    }
    router.push('/login');
  };

  const handleSeedDemo = () => {
    if (confirm('Load sample demonstration data across faculty, equipment, projects, and papers?')) {
      StorageService.seedSampleContent();
      window.location.reload();
    }
  };

  const handleResetBlank = () => {
    if (confirm('Reset portal back to clean production blank state (zero mock faculty/equipment)?')) {
      StorageService.resetToBlankState();
      window.location.reload();
    }
  };

  const NAV_LINKS = [
    { label: 'Overview', href: '/admin', icon: LayoutDashboard },
    { label: 'Media & Campus Photos', href: '/admin/media', icon: Camera },
    { label: 'Departments', href: '/admin/departments', icon: Building2 },
    { label: 'Faculty Profiles', href: '/admin/faculty', icon: Users },
    { label: 'Equipment & Labs', href: '/admin/equipment', icon: FlaskConical },
    { label: 'Projects & Publications', href: '/admin/projects', icon: BookMarked },
    { label: 'Public Inquiries', href: '/admin/messages', icon: MessageSquare },
    { label: 'Bulk CSV Tools', href: '/admin/import-export', icon: FileSpreadsheet },
    { label: 'Audit Log Trail', href: '/admin/audit', icon: History },
  ];

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#0B2A5B] text-white flex flex-col justify-between border-r border-slate-700 flex-shrink-0">
        <div>
          {/* Header */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#5A0A0F] border border-[#F5B800] flex items-center justify-center font-bold font-cinzel text-xs text-amber-300">
                KS
              </div>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-amber-300">KSSEM Admin</h2>
                <div className="text-[10px] text-slate-300 capitalize">{currentUser?.role?.replace('_', ' ') || 'Super Admin'}</div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#5A0A0F] text-[#F5B800] font-bold shadow-xs'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Demo Controls & Sign Out */}
        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="text-[10px] uppercase font-bold text-amber-300/80 tracking-wider">
            Data State Controls
          </div>

          <button
            onClick={handleSeedDemo}
            className="w-full text-left flex items-center gap-2 px-2.5 py-1.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-[11px] font-semibold transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Seed Demo Data</span>
          </button>

          <button
            onClick={handleResetBlank}
            className="w-full text-left flex items-center gap-2 px-2.5 py-1.5 rounded bg-red-500/20 hover:bg-red-500/30 text-red-300 text-[11px] font-semibold transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset to Blank State</span>
          </button>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
            <Link
              href="/"
              className="text-[11px] text-slate-300 hover:text-white flex items-center gap-1"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Public Portal</span>
            </Link>

            <button
              onClick={handleLogout}
              className="text-[11px] text-red-300 hover:text-red-100 flex items-center gap-1 font-semibold"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-7xl">
        {children}
      </main>
    </div>
  );
}
