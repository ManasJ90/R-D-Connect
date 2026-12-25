'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { StorageService } from '@/lib/storage';
import { matchesFaculty } from '@/lib/faculty-search';
import { Faculty } from '@/types/database';

type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value'> & {
  value: string;
  faculty?: Faculty[];
};

export function FacultySearchInput({ value, faculty, onKeyDown, onFocus, ...props }: Props) {
  const router = useRouter();
  const [records, setRecords] = useState<Faculty[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    setRecords(StorageService.getFaculty());
  }, []);

  const results = value.trim()
    ? (faculty ?? records).filter(f => f.is_active && matchesFaculty(f, value)).slice(0, 8)
    : [];
  const visible = open && results.length > 0;

  return (
    <div className="relative w-full" onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
        setOpen(false);
        setActive(-1);
      }
    }}>
      <input
        {...props}
        value={value}
        autoComplete="off"
        aria-label={props['aria-label'] || props.placeholder || 'Search'}
        onFocus={e => { setOpen(true); onFocus?.(e); }}
        onKeyDown={e => {
          if (visible && e.key === 'ArrowDown') {
            e.preventDefault();
            setActive(i => (i + 1) % results.length);
          } else if (visible && e.key === 'ArrowUp') {
            e.preventDefault();
            setActive(i => (i <= 0 ? results.length - 1 : i - 1));
          } else if (visible && e.key === 'Enter' && active >= 0 && active < results.length) {
            e.preventDefault();
            setOpen(false);
            router.push(`/faculty/${results[active].id}`);
          } else if (e.key === 'Escape') {
            setOpen(false);
            setActive(-1);
          }
          onKeyDown?.(e);
        }}
        onChange={e => {
          setOpen(true);
          setActive(-1);
          props.onChange?.(e);
        }}
      />
      {visible && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-96 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg">
          <div className="px-3 py-2 text-xs font-semibold text-slate-500">Faculty profiles</div>
          {results.map((f, index) => (
            <button
              key={f.id}
              type="button"
              onMouseDown={e => e.preventDefault()}
              onClick={() => { setOpen(false); router.push(`/faculty/${f.id}`); }}
              className={`flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-slate-100 ${active === index ? 'bg-slate-100' : ''}`}
            >
              {f.photo_url && <img src={f.photo_url} alt="" className="h-10 w-10 rounded-full object-cover" />}
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-[#0B2A5B]">{f.name}</span>
                <span className="block text-xs text-slate-500">{f.designation}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
