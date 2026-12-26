# Faculty uploads

1. Create a Supabase project and run `faculty-uploads.sql` in its SQL editor.
2. Create or invite each faculty user in Authentication → Users. Add their UUID, name and department to the allowlist using the SQL editor, for example

   ```sql
   insert into public.faculty_uploaders (user_id, faculty_name, department_id)
   values ('REPLACE-WITH-AUTH-USER-UUID', 'Faculty name', 'dept-cse');
   ```

   Use the matching ID from `INITIAL_DEPARTMENTS` in `src/lib/storage.ts`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the Vercel project's environment variables, then redeploy. Use the project's publishable/anon key only.
4. Faculty can sign in at `/faculty-portal` and publish PDFs up to 10 MB. Published files and metadata are publicly accessible. Only allowlisted users may upload.
