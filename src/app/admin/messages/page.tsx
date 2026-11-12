'use client';

import React, { useState, useEffect } from 'react';
import { MessageSquare, Mail, Phone, Check, Clock } from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { ContactMessage } from '@/types/database';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  useEffect(() => {
    setMessages(StorageService.getContactMessages());
  }, []);

  const markStatus = (id: string, status: 'read' | 'unread' | 'replied') => {
    StorageService.updateMessageStatus(id, status);
    setMessages(StorageService.getContactMessages());
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold font-heading text-[#0B2A5B]">Public Inquiries Desk</h1>
        <p className="text-xs text-slate-500">View and respond to testing requests and inquiries submitted through the contact desk.</p>
      </div>

      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 text-xs text-slate-500">
            No inquiries logged in the database yet.
          </div>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`p-6 rounded-2xl border transition-all text-xs space-y-3 ${
                m.status === 'unread' ? 'bg-amber-50/50 border-amber-300' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    m.status === 'unread' ? 'bg-red-100 text-red-800' :
                    m.status === 'replied' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {m.status}
                  </span>
                  <span className="font-bold text-slate-900 text-sm">{m.name}</span>
                  {m.department && (
                    <span className="text-slate-500 font-medium">({m.department})</span>
                  )}
                </div>

                <div className="text-slate-400 font-mono text-[11px]">
                  {new Date(m.timestamp).toLocaleString()}
                </div>
              </div>

              <div className="font-bold text-[#0B2A5B] text-sm">{m.subject}</div>

              <p className="text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 whitespace-pre-line">
                {m.message}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-4 text-slate-600">
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <a href={`mailto:${m.email}`} className="text-[#0B2A5B] hover:underline font-medium">
                      {m.email}
                    </a>
                  </span>
                  {m.phone && (
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{m.phone}</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => markStatus(m.id, 'read')}
                    className="px-3 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium"
                  >
                    Mark Read
                  </button>
                  <button
                    onClick={() => markStatus(m.id, 'replied')}
                    className="px-3 py-1 rounded bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-medium"
                  >
                    Mark Replied
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
