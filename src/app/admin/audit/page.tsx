'use client';

import React, { useState, useEffect } from 'react';
import { History, ShieldCheck, Download } from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { AuditLog } from '@/types/database';
import { jsonToCsv, downloadFile } from '@/lib/utils';

export default function AdminAuditPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);

  useEffect(() => {
    setLogs(StorageService.getAuditLogs());
  }, []);

  const handleExport = () => {
    const csv = jsonToCsv(logs);
    downloadFile(csv, `kssem-audit-logs-${new Date().toISOString().slice(0, 10)}.csv`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold font-heading text-[#0B2A5B]">System Audit Logs</h1>
          <p className="text-xs text-slate-500">Security and change tracking trail for all administrative actions.</p>
        </div>
        <button
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-3.5 py-2 rounded-lg text-xs font-semibold shadow-xs"
        >
          <Download className="w-4 h-4 text-[#0B2A5B]" />
          <span>Export Logs as CSV</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-700 font-bold border-b">
              <th className="p-3">Timestamp</th>
              <th className="p-3">User / Identity</th>
              <th className="p-3">Action</th>
              <th className="p-3">Entity</th>
              <th className="p-3">Audit Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {logs.map((l) => (
              <tr key={l.id} className="hover:bg-slate-50 font-mono">
                <td className="p-3 text-slate-400 text-[11px] whitespace-nowrap">
                  {new Date(l.timestamp).toLocaleString()}
                </td>
                <td className="p-3 font-semibold text-slate-800">{l.user_email}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    l.action === 'CREATE' ? 'bg-emerald-100 text-emerald-800' :
                    l.action === 'UPDATE' ? 'bg-blue-100 text-blue-800' :
                    l.action === 'DELETE' ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {l.action}
                  </span>
                </td>
                <td className="p-3 text-slate-600 font-semibold">{l.table_name}</td>
                <td className="p-3 text-slate-700 font-sans">{l.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
