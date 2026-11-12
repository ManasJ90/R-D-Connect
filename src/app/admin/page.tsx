'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Building2, 
  Users, 
  FlaskConical, 
  BookMarked, 
  FileText, 
  MessageSquare, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle, 
  Clock, 
  Sparkles,
  Camera
} from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { AuditLog, ContactMessage } from '@/types/database';

export default function AdminDashboardPage() {
  const [counts, setCounts] = useState({
    departments: 0,
    faculty: 0,
    equipment: 0,
    projects: 0,
    publications: 0,
    messages: 0,
    unreadMessages: 0
  });

  const [recentLogs, setRecentLogs] = useState<AuditLog[]>([]);
  const [recentMessages, setRecentMessages] = useState<ContactMessage[]>([]);

  useEffect(() => {
    const deps = StorageService.getDepartments();
    const facs = StorageService.getFaculty();
    const equips = StorageService.getEquipment();
    const projs = StorageService.getProjects();
    const pubs = StorageService.getPublications();
    const msgs = StorageService.getContactMessages();
    const logs = StorageService.getAuditLogs();

    setCounts({
      departments: deps.length,
      faculty: facs.length,
      equipment: equips.length,
      projects: projs.length,
      publications: pubs.length,
      messages: msgs.length,
      unreadMessages: msgs.filter(m => m.status === 'unread').length
    });

    setRecentLogs(logs.slice(0, 5));
    setRecentMessages(msgs.slice(0, 3));
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#A81F24]">Administrative Console</span>
          <h1 className="text-2xl font-extrabold font-heading text-[#0B2A5B]">
            KSSEM Research & Development Control Center
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage academic departments, faculty rosters, lab apparatus registers, and research publications.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/media"
            className="bg-[#A81F24] hover:bg-[#8B1117] text-white px-3.5 py-2 rounded-lg text-xs font-semibold shadow transition-colors flex items-center gap-1.5"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Manage Campus & Photos</span>
          </Link>
          <Link
            href="/"
            target="_blank"
            className="bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-4 py-2 rounded-lg text-xs font-semibold shadow transition-colors"
          >
            Open Live Portal ↗
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Link href="/admin/departments" className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs hover:border-[#A81F24] transition-all">
          <Building2 className="w-5 h-5 text-[#A81F24] mb-2" />
          <div className="text-xl font-bold text-[#0B2A5B]">{counts.departments}</div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Departments</div>
        </Link>

        <Link href="/admin/faculty" className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs hover:border-[#0B2A5B] transition-all">
          <Users className="w-5 h-5 text-[#0B2A5B] mb-2" />
          <div className="text-xl font-bold text-[#0B2A5B]">{counts.faculty}</div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Faculty</div>
        </Link>

        <Link href="/admin/equipment" className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs hover:border-emerald-600 transition-all">
          <FlaskConical className="w-5 h-5 text-emerald-600 mb-2" />
          <div className="text-xl font-bold text-[#0B2A5B]">{counts.equipment}</div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Equipment</div>
        </Link>

        <Link href="/admin/projects" className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs hover:border-blue-600 transition-all">
          <BookMarked className="w-5 h-5 text-blue-600 mb-2" />
          <div className="text-xl font-bold text-[#0B2A5B]">{counts.projects}</div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Projects</div>
        </Link>

        <Link href="/admin/projects" className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs hover:border-[#8B1117] transition-all">
          <FileText className="w-5 h-5 text-[#8B1117] mb-2" />
          <div className="text-xl font-bold text-[#0B2A5B]">{counts.publications}</div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Publications</div>
        </Link>

        <Link href="/admin/messages" className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs hover:border-amber-600 transition-all">
          <MessageSquare className="w-5 h-5 text-amber-600 mb-2" />
          <div className="text-xl font-bold text-[#0B2A5B]">
            {counts.messages} {counts.unreadMessages > 0 && <span className="text-xs text-red-600 font-normal">({counts.unreadMessages} new)</span>}
          </div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Inquiries</div>
        </Link>
      </div>

      {/* Two Columns: Recent Inquiries & Recent Audit Trail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Inquiries */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-[#0B2A5B] uppercase tracking-wider">
              Recent Public Inquiries
            </h3>
            <Link href="/admin/messages" className="text-xs text-[#A81F24] font-semibold hover:underline">
              View All ({counts.messages}) →
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500">
              No inquiries submitted yet through the contact desk.
            </div>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((m) => (
                <div key={m.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{m.name}</span>
                    <span className="text-[10px] text-slate-400">{new Date(m.timestamp).toLocaleDateString()}</span>
                  </div>
                  <div className="text-[#A81F24] font-medium">{m.subject}</div>
                  <p className="text-slate-600 line-clamp-2">{m.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Audit Trail */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-[#0B2A5B] uppercase tracking-wider">
              System Audit Trail
            </h3>
            <Link href="/admin/audit" className="text-xs text-[#A81F24] font-semibold hover:underline">
              View Full Logs →
            </Link>
          </div>

          <div className="space-y-2.5">
            {recentLogs.map((log) => (
              <div key={log.id} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-800">
                      {log.action}
                    </span>
                    <span className="font-semibold text-slate-800">{log.table_name}</span>
                  </div>
                  <div className="text-slate-500 text-[11px] mt-0.5">{log.details}</div>
                </div>
                <span className="text-[10px] text-slate-400 font-mono whitespace-nowrap">
                  {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
