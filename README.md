# KSSEM Research & Development Portal

Sample Research & Development web application for **K. S. School of Engineering and Management (KSSEM)**, Bengaluru. This is not the official KSSEM website.
Affiliated to **VTU Belagavi**, Approved by **AICTE New Delhi**, Accredited by **NAAC & NBA** (CSE, ECE, ME, CV).

---

## 🚀 Live Local Server
The portal is running on:
**[http://localhost:3000](http://localhost:3000)**

---

## 🎨 Institutional Design System Tokens
- **Primary Navy:** `#0B2A5B` (Header titles, primary navbar, deep brand accents)
- **Maroon Gradient:** `#5A0A0F` to `#8B1117` fading into navy (hero and featured banners)
- **Card Red:** `#A81F24` (Department cards, primary action badges, accents)
- **Gold Accent:** `#F5B800` (Section headings, highlights, borders, serif uppercase tags)
- **Neutrals:** `#FFFFFF` (Cards), `#F8FAFC` (Page background), `#1E293B` (Body text), `#64748B` (Muted captions)
- **Typography:**
  - Headings & Accents: *Playfair Display* & *Cinzel*
  - Body & UI: *Inter* / *Poppins*

---

## 🏛 Core Academic Departments (Sub-Portals)
1. **Computer Science & Engineering (CSE)** – `/departments/cse`
2. **Artificial Intelligence & Data Science (AI&DS)** – `/departments/aids`
3. **Computer Science & Business Systems (CSBS)** – `/departments/csbs`
4. **Civil Engineering (Civil)** – `/departments/civil`
5. **Mechanical Engineering (Mechanical)** – `/departments/mechanical`
6. **Electronics & Communication Engineering (ECE)** – `/departments/ece`

Each department sub-portal contains **8 specialized tabs**:
1. About & HOD Message
2. Vision & Mission
3. Faculty Directory (Filtered)
4. Research Areas & Thrust Fields
5. Labs & Specialized Equipment
6. Department Projects & Publications
7. Patents & Achievements
8. Gallery & Location Desk

---

## 🔑 Authentication & Admin Console
- **Login URL:** `/login` (Discreet link at the bottom footer anchor as requested)
- **Admin Control Center:** `/admin`
- **Supported Role Presets (One-click toggle on Login Screen):**
  - **Super Administrator:** `admin@kssem.edu.in`
  - **Department Admin (HOD):** `hod.cse@kssem.edu.in`
  - **Faculty Scholar:** `faculty@kssem.edu.in`
  - **Lab Technician:** `labtech@kssem.edu.in`

### Administrative Features:
- **Departments Manager:** Add new branches and edit HOD statements (`/admin/departments`)
- **Faculty Directory CRUD:** Add/edit professors, Google Scholar, Scopus, ORCID links (`/admin/faculty`)
- **Specialized Equipment Register:** Manage lab instruments, UTM capacity, testing slots (`/admin/equipment`)
- **Grants & Publications:** Manage VGST/AICTE projects and Scopus citations (`/admin/projects`)
- **Public Inquiries Desk:** Review inquiries submitted via contact desk (`/admin/messages`)
- **Bulk CSV Import & Export:** Fast batch export/import for records (`/admin/import-export`)
- **Audit Logs:** Security and update audit trail (`/admin/audit`)
- **Data State Toggle:** One-click "Seed Demo Data" or "Reset to Blank Production State" directly from the sidebar.

---

## 🛠 Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Google Fonts
- **Icons:** Lucide React
- **Data Architecture:** Dual Data Layer (Instant Local Offline Storage + Supabase PostgreSQL bindings)
- **Database Schema:** `supabase/schema.sql` (20+ tables & RLS policies)
