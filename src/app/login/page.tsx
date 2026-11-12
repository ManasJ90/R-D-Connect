'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Lock, 
  Mail, 
  KeyRound, 
  ShieldCheck, 
  ArrowRight, 
  Building2, 
  UserCheck 
} from 'lucide-react';
import { StorageService } from '@/lib/storage';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@kssem.edu.in');
  const [password, setPassword] = useState('••••••••');
  const [role, setRole] = useState<'super_admin' | 'dept_admin' | 'faculty' | 'staff'>('super_admin');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (typeof window !== 'undefined') {
      localStorage.setItem('kssem_auth_user', JSON.stringify({
        email,
        role,
        name: role === 'super_admin' ? 'Super Administrator' :
              role === 'dept_admin' ? 'HOD (Dr. Venkataramana)' :
              role === 'faculty' ? 'Faculty Researcher' : 'Lab Technician',
        loggedAt: new Date().toISOString()
      }));
    }

    StorageService.logAudit(role.toUpperCase(), 'LOGIN', 'auth', 'session', `User logged in with role: ${role}`);

    setTimeout(() => {
      setLoading(false);
      router.push('/admin');
    }, 400);
  };

  const selectPreset = (r: 'super_admin' | 'dept_admin' | 'faculty' | 'staff', mail: string) => {
    setRole(r);
    setEmail(mail);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B2A5B] via-[#5A0A0F] to-[#071B3B] py-16 px-4 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        {/* Top Header */}
        <div className="bg-[#0B2A5B] p-6 text-center text-white space-y-2 border-b-2 border-[#F5B800]">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0B2A5B] to-[#5A0A0F] mx-auto p-1 ring-2 ring-[#F5B800] flex items-center justify-center">
            <span className="font-cinzel text-sm font-bold text-amber-300">KSSEM</span>
          </div>

          <h1 className="text-xl font-extrabold font-heading text-white">
            Authorized Personnel Portal
          </h1>
          <p className="text-xs text-amber-200 font-medium">
            Administrative & Academic CMS Console
          </p>
        </div>

        {/* Preset Selector */}
        <div className="p-6 space-y-5">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Select Role Preset (One-Click Testing):
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => selectPreset('super_admin', 'admin@kssem.edu.in')}
                className={`p-2 rounded-lg border text-left transition-all ${
                  role === 'super_admin' 
                    ? 'border-[#0B2A5B] bg-[#0B2A5B]/10 font-bold text-[#0B2A5B]' 
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="font-semibold">Super Admin</div>
                <div className="text-[10px] text-slate-500">Full CMS Access</div>
              </button>

              <button
                type="button"
                onClick={() => selectPreset('dept_admin', 'hod.cse@kssem.edu.in')}
                className={`p-2 rounded-lg border text-left transition-all ${
                  role === 'dept_admin' 
                    ? 'border-[#0B2A5B] bg-[#0B2A5B]/10 font-bold text-[#0B2A5B]' 
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="font-semibold">Dept Admin (HOD)</div>
                <div className="text-[10px] text-slate-500">Branch Scoped</div>
              </button>

              <button
                type="button"
                onClick={() => selectPreset('faculty', 'faculty@kssem.edu.in')}
                className={`p-2 rounded-lg border text-left transition-all ${
                  role === 'faculty' 
                    ? 'border-[#0B2A5B] bg-[#0B2A5B]/10 font-bold text-[#0B2A5B]' 
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="font-semibold">Faculty Scholar</div>
                <div className="text-[10px] text-slate-500">Profile & Papers</div>
              </button>

              <button
                type="button"
                onClick={() => selectPreset('staff', 'labtech@kssem.edu.in')}
                className={`p-2 rounded-lg border text-left transition-all ${
                  role === 'staff' 
                    ? 'border-[#0B2A5B] bg-[#0B2A5B]/10 font-bold text-[#0B2A5B]' 
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="font-semibold">Lab Technician</div>
                <div className="text-[10px] text-slate-500">Equipment & Slots</div>
              </button>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Institutional Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white py-2.5 rounded-lg font-bold uppercase tracking-wider text-xs shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-2 text-center text-[11px] text-slate-500">
            <Link href="/" className="text-[#A81F24] hover:underline">
              ← Return to KSSEM Public Portal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
