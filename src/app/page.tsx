'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Building2, 
  FlaskConical, 
  Award, 
  BookMarked, 
  FileText, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle2, 
  Calendar, 
  ChevronRight, 
  Search, 
  Download, 
  Users, 
  Target, 
  Lightbulb, 
  ShieldCheck, 
  MapPin,
  Camera,
  Layers,
  Sparkles
} from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { Department, NewsEvent, SiteSettings } from '@/types/database';

export default function HomePage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [newsEvents, setNewsEvents] = useState<NewsEvent[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  // Dynamic stats from real storage
  const [stats, setStats] = useState({
    departmentsCount: 7,
    facultyCount: 0,
    equipmentCount: 0,
    projectsCount: 0,
    publicationsCount: 0,
    patentsCount: 0
  });

  useEffect(() => {
    const deps = StorageService.getDepartments();
    const facs = StorageService.getFaculty();
    const equips = StorageService.getEquipment();
    const projs = StorageService.getProjects();
    const pubs = StorageService.getPublications();
    const pats = StorageService.getPatents();
    const news = StorageService.getNewsEvents();
    const settings = StorageService.getSiteSettings();

    setDepartments(deps);
    setNewsEvents(news);
    setSiteSettings(settings);
    setStats({
      departmentsCount: deps.length,
      facultyCount: facs.length,
      equipmentCount: equips.length,
      projectsCount: projs.length,
      publicationsCount: pubs.length,
      patentsCount: pats.length,
    });
  }, []);

  const heroSlides = [
    {
      badge: 'R&D CONNECT • Institutional Research Hub',
      title: 'R&D Connect: Pioneering Research & Innovation at KSSEM',
      subtitle: 'Catalyzing interdisciplinary discovery across 7 academic departments, state-of-the-art research laboratories, and VTU-recognized Ph.D. centers.',
      ctaPrimary: { label: 'Explore Department Portals', href: '/departments' },
      ctaSecondary: { label: 'Specialized Labs & Equipment', href: '/facilities' },
    },
    {
      badge: 'R&D CONNECT • Sponsored Research & Grants',
      title: 'R&D Connect: Driving High-Impact Funded Research Programs',
      subtitle: 'Partnering with VGST, AICTE, and national funding bodies with comprehensive seed support for emerging faculty investigators.',
      ctaPrimary: { label: 'View Funded Projects', href: '/projects' },
      ctaSecondary: { label: 'Research Cell Direct Desk', href: '/rd/contact' },
    },
    {
      badge: 'R&D CONNECT • Patents & Intellectual Property',
      title: 'R&D Connect: Protecting and Commercializing Inventions',
      subtitle: 'Dedicated IPR and Patent facilitation cell from initial prior-art novelty search to complete patent grant and technology licensing.',
      ctaPrimary: { label: 'Patents & IPR Directory', href: '/patents' },
      ctaSecondary: { label: 'Industry MoUs', href: '/mous' },
    }
  ];

  const thrustAreas = [
    { title: 'Generative AI & Data Intelligence', dept: 'CSE & AI&DS', desc: 'Large language modeling, computer vision in biomedical imaging, and edge intelligence.' },
    { title: 'Advanced Concrete & Green Infrastructure', dept: 'Civil Engineering', desc: 'Geopolymer concrete, industrial slag utilization, and non-destructive structural health evaluation.' },
    { title: 'VLSI Design & 5G/6G RF Systems', dept: 'ECE', desc: 'Low-power microelectronics, RF antenna design, and embedded IoT hardware testbenches.' },
    { title: 'Composite Materials & Mechatronics', dept: 'Mechanical Engineering', desc: 'Tribology of lightweight hybrid polymer composites and automated robotic workcells.' },
    { title: 'Enterprise Computing & FinTech', dept: 'CSBS', desc: 'Algorithmic trading risk models, enterprise ERP scaling, and blockchain ledger protocols.' },
    { title: 'Renewable Microgrids & Smart Energy', dept: 'Interdisciplinary', desc: 'AI-driven grid synchronization, solar thermal storage, and automated fault isolations.' },
  ];

  const campusBuildingPhoto = siteSettings?.campus_photo_url || '/images/kssem-campus-building.jpg';
  const campusWidePhoto = siteSettings?.campus_wide_photo_url || '/images/kssem-campus-wide.jpg';

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* 1. HERO CAROUSEL SECTION WITH REAL CAMPUS PHOTOGRAPHY */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#5A0A0F] via-[#8B1117] to-[#0B2A5B] text-white py-14 md:py-20">
        {/* Subtle patterned overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F5B800_1px,transparent_1px)] [background-size:24px_24px]"></div>

        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Main Hero Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="bg-[#F5B800] text-[#071B3B] font-cinzel font-extrabold px-3 py-1 rounded-full text-xs uppercase tracking-wider shadow-md">
                  R&D CONNECT
                </span>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-amber-300/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5 text-[#F5B800]" />
                  <span>{heroSlides[activeSlide].badge}</span>
                </div>
              </div>

              <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight">
                {heroSlides[activeSlide].title}
              </h1>

              <p className="text-slate-200 text-sm md:text-base leading-relaxed max-w-2xl font-light">
                {heroSlides[activeSlide].subtitle}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={heroSlides[activeSlide].ctaPrimary.href}
                  className="bg-[#F5B800] hover:bg-[#d99b00] text-[#071B3B] font-bold px-6 py-3 rounded-lg text-xs md:text-sm uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2 group"
                >
                  <span>{heroSlides[activeSlide].ctaPrimary.label}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href={heroSlides[activeSlide].ctaSecondary.href}
                  className="bg-white/15 hover:bg-white/25 text-white border border-white/30 font-semibold px-6 py-3 rounded-lg text-xs md:text-sm backdrop-blur-sm transition-all duration-200"
                >
                  {heroSlides[activeSlide].ctaSecondary.label}
                </Link>
              </div>

              {/* Carousel Indicators */}
              <div className="flex items-center gap-3 pt-4">
                {heroSlides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveSlide(i)}
                    aria-label={`Slide ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeSlide === i ? 'w-8 bg-[#F5B800]' : 'w-2 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right: Featured Real KSSEM Campus Photo Frame */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border-2 border-amber-400/40 shadow-2xl bg-[#071B3B] group">
                <img
                  src={campusBuildingPhoto}
                  alt="KSSEM Campus Building - K. S. School of Engineering and Management"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-5 text-white">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#F5B800] font-cinzel mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>KSSEM Main Campus • Kanakapura Road</span>
                  </div>
                  <h3 className="text-base font-bold text-white font-heading leading-tight">
                    Sir M. Visvesvaraya Research Block
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-1">
                    Houses centralized testing UTM laboratories, AI workstation clusters, and VTU recognized Ph.D. centers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DYNAMIC LIVE COUNTERS & INSTITUTIONAL METRICS */}
      <section className="bg-white border-b border-slate-200 py-8 shadow-xs">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {/* Stat 1 */}
            <div className="bg-[#F8FAFC] border border-slate-200 p-4 rounded-xl text-center hover:border-[#A81F24] transition-all">
              <Building2 className="w-5 h-5 text-[#A81F24] mx-auto mb-1.5" />
              <div className="text-2xl font-extrabold text-[#0B2A5B] font-heading">{stats.departmentsCount}</div>
              <div className="text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Academic Depts</div>
            </div>

            {/* Stat 2 */}
            <div className="bg-[#F8FAFC] border border-slate-200 p-4 rounded-xl text-center hover:border-[#0B2A5B] transition-all">
              <Users className="w-5 h-5 text-[#0B2A5B] mx-auto mb-1.5" />
              <div className="text-2xl font-extrabold text-[#0B2A5B] font-heading">{stats.facultyCount}</div>
              <div className="text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Research Faculty</div>
            </div>

            {/* Stat 3 */}
            <div className="bg-[#F8FAFC] border border-slate-200 p-4 rounded-xl text-center hover:border-emerald-600 transition-all">
              <FlaskConical className="w-5 h-5 text-emerald-600 mx-auto mb-1.5" />
              <div className="text-2xl font-extrabold text-[#0B2A5B] font-heading">{stats.equipmentCount}</div>
              <div className="text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Major Equipment</div>
            </div>

            {/* Stat 4 */}
            <div className="bg-[#F8FAFC] border border-slate-200 p-4 rounded-xl text-center hover:border-blue-600 transition-all">
              <BookMarked className="w-5 h-5 text-blue-600 mx-auto mb-1.5" />
              <div className="text-2xl font-extrabold text-[#0B2A5B] font-heading">{stats.projectsCount}</div>
              <div className="text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Funded Projects</div>
            </div>

            {/* Stat 5 */}
            <div className="bg-[#F8FAFC] border border-slate-200 p-4 rounded-xl text-center hover:border-[#8B1117] transition-all">
              <FileText className="w-5 h-5 text-[#8B1117] mx-auto mb-1.5" />
              <div className="text-2xl font-extrabold text-[#0B2A5B] font-heading">{stats.publicationsCount}</div>
              <div className="text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Scopus / WoS Papers</div>
            </div>

            {/* Stat 6 */}
            <div className="bg-[#F8FAFC] border border-slate-200 p-4 rounded-xl text-center hover:border-amber-600 transition-all">
              <Award className="w-5 h-5 text-amber-600 mx-auto mb-1.5" />
              <div className="text-2xl font-extrabold text-[#0B2A5B] font-heading">{stats.patentsCount}</div>
              <div className="text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Patents Filed/Granted</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CAMPUS RESEARCH INFRASTRUCTURE & FACILITIES PHOTOGRAPHY SHOWCASE */}
      <section className="py-14 max-w-7xl mx-auto px-4 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-bold text-[#A81F24] uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-[#F5B800]" />
              <span>Campus Photography & Facilities</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-[#0B2A5B]">
              World-Class Infrastructure for Advanced Research
            </h2>
          </div>
          <Link
            href="/facilities"
            className="text-xs font-bold text-[#0B2A5B] hover:text-[#A81F24] flex items-center gap-1 transition-colors"
          >
            <span>View Testing Equipment & Labs Catalog</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Panoramic Campus Photo Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden group">
            <div className="relative h-64 overflow-hidden bg-slate-900">
              <img
                src={campusWidePhoto}
                alt="KSSEM Panoramic Campus View - Sir M. Visvesvaraya Block"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-[#0B2A5B]/90 backdrop-blur-md text-[#F5B800] text-[10px] font-cinzel font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-[#F5B800]/30">
                Main Institutional Campus
              </div>
            </div>
            <div className="p-5 space-y-2">
              <h3 className="text-base font-bold text-[#0B2A5B]">
                Sir M. Visvesvaraya Block & R&D Laboratories
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Spread across lush green acres on Kanakapura Road, the academic campus houses comprehensive state-of-the-art facilities for materials testing, robotics prototyping, and interdisciplinary data sciences.
              </p>
            </div>
          </div>

          {/* Academic Wings Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden group">
            <div className="relative h-64 overflow-hidden bg-slate-900">
              <img
                src={campusBuildingPhoto}
                alt="KSSEM Engineering Departments & Research Centers"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-[#5A0A0F]/90 backdrop-blur-md text-amber-200 text-[10px] font-cinzel font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-amber-300/30">
                Engineering Wings
              </div>
            </div>
            <div className="p-5 space-y-2">
              <h3 className="text-base font-bold text-[#0B2A5B]">
                Specialized Department Complexes & Centers of Excellence
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dedicated wings for CSE, AI&DS, CSBS, Civil, Mechanical, and ECE departments, equipped with 1000 kN UTM apparatus, GPU compute clusters, and VTU-recognized Ph.D. research cells.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEAN'S WELCOME WITH PHOTOGRAPH SPACE & ANNOUNCEMENTS TICKER */}
      <section className="py-12 bg-slate-100/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Dean R&D Message with Photo Frame */}
            <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#A81F24] uppercase tracking-wider">
                <Lightbulb className="w-4 h-4 text-[#F5B800]" />
                <span>Leadership Vision</span>
              </div>

              <h2 className="text-2xl font-bold font-heading text-[#0B2A5B]">
                Message from Dean & Director (Research & Development)
              </h2>

              <div className="flex flex-col sm:flex-row gap-5 items-start bg-slate-50 p-5 rounded-2xl border-l-4 border-[#A81F24]">
                {/* Dean Photograph / Dignified Academic Avatar */}
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#0B2A5B] to-[#5A0A0F] text-amber-300 flex items-center justify-center font-bold text-2xl font-cinzel shadow-md ring-2 ring-[#F5B800] flex-shrink-0 overflow-hidden">
                  {siteSettings?.rd_dean_photo_url ? (
                    <img
                      src={siteSettings.rd_dean_photo_url}
                      alt={siteSettings.rd_dean_name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>DR</span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[#0B2A5B]">
                    {siteSettings?.rd_dean_name || 'Dr. K. Rama Narasimha'}
                  </h3>
                  <div className="text-xs text-[#A81F24] font-semibold">
                    {siteSettings?.rd_dean_title || 'Principal & Director, KSSEM | Convener, R&D Cell'}
                  </div>
                  <blockquote className="text-xs text-slate-700 italic leading-relaxed pt-2">
                    &quot;{siteSettings?.rd_dean_message || 'Research and Development is the cornerstone of intellectual growth and nation-building at KSSEM. Our R&D Cell empowers faculty and students with seed funding, research centers, industry MoUs, and patent filing support to transform visionary ideas into impactful societal solutions.'}&quot;
                  </blockquote>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs">
                <Link
                  href="/about"
                  className="font-bold text-[#A81F24] hover:text-[#0B2A5B] flex items-center gap-1 transition-colors"
                >
                  <span>Read Full Institutional R&D Charter</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/rd/contact"
                  className="bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow transition-colors"
                >
                  Contact Desk Directly
                </Link>
              </div>
            </div>

            {/* Right: Announcements & Call for Proposals Ticker */}
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0B2A5B] uppercase tracking-wider">
                  <Calendar className="w-4 h-4 text-[#A81F24]" />
                  <span>R&D Notices & Calls</span>
                </div>
                <span className="text-[10px] bg-red-100 text-[#A81F24] font-bold px-2 py-0.5 rounded">
                  Live Updates
                </span>
              </div>

              <div className="space-y-3">
                {newsEvents.map((item) => (
                  <div 
                    key={item.id}
                    className="p-3 bg-slate-50 border-l-3 border-[#A81F24] rounded-r-lg hover:bg-slate-100/80 transition-colors"
                  >
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                      <span className="uppercase font-semibold tracking-wider text-[#A81F24]">{item.type.replace(/_/g, ' ')}</span>
                      <span>{item.date}</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#0B2A5B] leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link 
                  href="/search"
                  className="block text-center text-xs font-semibold text-[#0B2A5B] hover:text-[#A81F24] py-1.5"
                >
                  View all announcements & archives →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DEPARTMENT SUB-PORTALS DIRECTORY GRID */}
      <section className="py-14 max-w-7xl mx-auto px-4 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold text-[#A81F24] uppercase tracking-wider mb-1">
              Academic Sub-Portals
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-[#0B2A5B]">
              Explore Departments & Research Domains
            </h2>
          </div>
          <p className="text-xs md:text-sm text-slate-600 max-w-md">
            Each department features dedicated HOD visions, faculty CVs, specialized laboratory equipment, and research publications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <div
              key={dept.id}
              className="bg-white rounded-2xl border-t-4 border-[#A81F24] border-x border-b border-slate-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-[#0B2A5B]/10 text-[#0B2A5B] text-xs font-extrabold px-2.5 py-1 rounded font-mono">
                    {dept.code}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">VTU Recognized</span>
                </div>

                <h3 className="text-base font-bold text-[#0B2A5B] group-hover:text-[#A81F24] transition-colors leading-snug">
                  {dept.name}
                </h3>

                <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                  {dept.vision}
                </p>

                {dept.thrust_areas && dept.thrust_areas.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Thrust Areas:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {dept.thrust_areas.slice(0, 2).map((ta, i) => (
                        <span key={i} className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded font-medium">
                          {ta}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500">
                  HOD: {dept.hod_name.split(' ')[0]} {dept.hod_name.split(' ')[1] || ''}
                </span>
                <Link
                  href={`/departments/${dept.slug}`}
                  className="text-xs font-bold text-[#A81F24] group-hover:text-[#0B2A5B] flex items-center gap-1 transition-colors"
                >
                  <span>View Portal</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. INTERDISCIPLINARY THRUST FIELDS */}
      <section className="py-14 bg-slate-100/70 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="text-xs font-bold text-[#A81F24] uppercase tracking-wider">
              Interdisciplinary Clusters
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-[#0B2A5B]">
              Strategic Focus & Thrust Areas
            </h2>
            <p className="text-xs md:text-sm text-slate-600">
              Targeted applied research clusters meeting national priorities and societal needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {thrustAreas.map((area, idx) => (
              <div 
                key={idx}
                className="bg-white p-5 rounded-xl border border-slate-200 hover:border-[#F5B800] transition-colors shadow-2xs"
              >
                <div className="flex items-center justify-between text-[11px] text-amber-700 font-bold mb-2">
                  <span>{area.dept}</span>
                  <span className="font-mono text-slate-400">0{idx + 1}</span>
                </div>
                <h3 className="text-sm font-bold text-[#0B2A5B] mb-2">{area.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION FOR RESEARCH COLLABORATION */}
      <section className="bg-gradient-to-r from-[#0B2A5B] to-[#5A0A0F] text-white py-14">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-white">
            Partner with KSSEM Research & Development
          </h2>
          <p className="text-xs md:text-sm text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Whether you are an industry partner seeking specialized testing on our 1000 kN UTM, a researcher looking for PhD guidance under VTU, or a funding agency reviewing proposal capabilities, our direct R&D desk is ready to support you.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/rd/contact"
              className="bg-[#F5B800] hover:bg-[#d99b00] text-[#071B3B] font-bold px-6 py-3 rounded-lg text-xs uppercase tracking-wider shadow transition-colors"
            >
              Contact R&D Desk Directly
            </Link>
            <Link
              href="/facilities"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg text-xs border border-white/30 transition-colors"
            >
              Check Lab Equipment Directory
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
