-- Run in the Supabase SQL editor after creating faculty Auth users.
create table if not exists public.faculty_uploaders (
  user_id uuid primary key references auth.users(id) on delete cascade,
  faculty_name text not null,
  department_id text not null
);
alter table public.faculty_uploaders enable row level security;
create policy "Faculty can read own profile" on public.faculty_uploaders
  for select to authenticated using (user_id = auth.uid());

create table if not exists public.faculty_research (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  faculty_name text not null,
  department_id text not null,
  title text not null check (char_length(title) between 1 and 300),
  journal_name text not null default '',
  document_type text not null check (document_type in ('publication', 'research_document')),
  file_path text not null unique,
  created_at timestamptz not null default now()
);
alter table public.faculty_research enable row level security;
create policy "Public can read research" on public.faculty_research for select using (true);
create policy "Approved faculty can publish" on public.faculty_research for insert to authenticated
  with check (
    user_id = auth.uid() and file_path like auth.uid()::text || '/%' and
    exists (select 1 from public.faculty_uploaders f where f.user_id = auth.uid()
      and f.faculty_name = faculty_research.faculty_name
      and f.department_id = faculty_research.department_id)
  );
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('faculty-research', 'faculty-research', true, 10485760, array['application/pdf'])
on conflict (id) do nothing;
create policy "Approved faculty upload PDFs" on storage.objects for insert to authenticated
  with check (bucket_id = 'faculty-research' and (storage.foldername(name))[1] = auth.uid()::text
    and exists (select 1 from public.faculty_uploaders where user_id = auth.uid()));
create policy "Faculty remove own pending uploads" on storage.objects for delete to authenticated
  using (bucket_id = 'faculty-research' and (storage.foldername(name))[1] = auth.uid()::text);
