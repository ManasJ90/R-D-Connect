'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

type Profile = { faculty_name: string; department_id: string };

export function FacultyResearchPortal({ embedded = false }: { embedded?: boolean }) {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [userId, setUserId] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [title, setTitle] = useState('');
  const [journal, setJournal] = useState('');
  const [kind, setKind] = useState('publication');
  const [file, setFile] = useState<File | null>(null);
  const [fileKey, setFileKey] = useState(0);

  async function loadProfile() {
    if (!supabase) return;
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setProfile(null); setUserId(''); return; }
    const { data, error } = await supabase.from('faculty_uploaders')
      .select('faculty_name, department_id').eq('user_id', user.id).maybeSingle();
    if (error || !data) {
      await supabase.auth.signOut();
      setMessage('This account has not been approved for faculty uploads.');
      return;
    }
    setUserId(user.id);
    setProfile(data);
    return true;
  }

  useEffect(() => { void loadProfile(); }, []);

  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabase) return;
    const form = new FormData(e.currentTarget);
    setBusy(true); setMessage('');
    const { error } = await supabase.auth.signInWithPassword({
      email: String(form.get('email')), password: String(form.get('password'))
    });
    if (error) setMessage(error.message);
    else if (await loadProfile()) router.push('/publications?upload=1');
    setBusy(false);
  }

  async function upload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabase || !profile || !userId || !file) return;
    if (file.type !== 'application/pdf' || file.size > 10485760) {
      setMessage('Choose a PDF up to 10 MB.'); return;
    }
    setBusy(true); setMessage('');
    const path = userId + '/' + crypto.randomUUID() + '.pdf';
    const { error: uploadError } = await supabase.storage.from('faculty-research')
      .upload(path, file, { contentType: 'application/pdf' });
    if (uploadError) { setMessage(uploadError.message); setBusy(false); return; }
    const { error } = await supabase.from('faculty_research').insert({
      user_id: userId, ...profile, title: title.trim(), journal_name: journal.trim(),
      document_type: kind, file_path: path
    });
    if (error) {
      await supabase.storage.from('faculty-research').remove([path]);
      setMessage(error.message);
    } else {
      setMessage('Published successfully. Your PDF is now visible in Publications.');
      setTitle(''); setJournal(''); setFile(null); setFileKey(k => k + 1);
    }
    setBusy(false);
  }

  const input = 'w-full rounded-lg border border-slate-300 p-2 text-sm';
  return <div className={embedded ? '' : 'min-h-screen bg-slate-50 py-12 px-4'}>
    <div className="mx-auto max-w-lg rounded-2xl border bg-white p-6 shadow-sm space-y-5">
      <h1 className="text-2xl font-bold text-[#0B2A5B]">{embedded ? 'Upload Research' : 'Faculty Login'}</h1>
      {!supabase ? <p className="text-sm text-amber-800">Faculty uploads require Supabase configuration. Contact the site administrator.</p>
        : profile ? <>
          <p className="text-sm">Signed in as {profile.faculty_name}</p>
          <form onSubmit={upload} className="space-y-4">
            <label className="block text-sm">Title<input className={input} required maxLength={300} value={title} onChange={e => setTitle(e.target.value)} /></label>
            <label className="block text-sm">Journal or source<input className={input} value={journal} onChange={e => setJournal(e.target.value)} /></label>
            <label className="block text-sm">Type<select className={input} value={kind} onChange={e => setKind(e.target.value)}>
              <option value="publication">Publication</option><option value="research_document">Research document</option>
            </select></label>
            <label className="block text-sm">PDF (up to 10 MB)<input key={fileKey} className={input} required type="file" accept="application/pdf,.pdf" onChange={e => setFile(e.target.files?.[0] || null)} /></label>
            <button disabled={busy} className="rounded bg-[#0B2A5B] px-4 py-2 text-white">Publish research</button>
          </form>
          <button className="text-sm underline" onClick={async () => { await supabase?.auth.signOut(); setProfile(null); setUserId(''); setMessage(''); }}>Sign out</button>
        </> : <form onSubmit={login} className="space-y-4">
          <label className="block text-sm">Email<input className={input} name="email" type="email" required autoComplete="username" /></label>
          <label className="block text-sm">Password<input className={input} name="password" type="password" required autoComplete="current-password" /></label>
          <button disabled={busy} className="rounded bg-[#0B2A5B] px-4 py-2 text-white">Sign in</button>
        </form>}
      {message && <p role="status" className="text-sm text-[#A81F24]">{message}</p>}
      <Link href="/publications" className="text-sm text-[#0B2A5B] underline">View publications</Link>
    </div>
  </div>;
}
