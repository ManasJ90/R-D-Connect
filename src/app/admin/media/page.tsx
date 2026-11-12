'use client';

import React, { useState, useEffect } from 'react';
import { 
  Camera, 
  Upload, 
  CheckCircle2, 
  RefreshCw, 
  Image as ImageIcon, 
  Sparkles,
  Building2,
  UserCheck
} from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { SiteSettings } from '@/types/database';

export default function AdminMediaPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(StorageService.getSiteSettings());
  }, []);

  if (!settings) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.saveSiteSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'campus_photo_url' | 'campus_wide_photo_url' | 'rd_dean_photo_url') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const dataUrl = evt.target?.result as string;
      setSettings(prev => prev ? { ...prev, [field]: dataUrl } : null);
    };
    reader.readAsDataURL(file);
  };

  const resetToUploadedDefault = (field: 'campus_photo_url' | 'campus_wide_photo_url', defaultPath: string) => {
    setSettings(prev => prev ? { ...prev, [field]: defaultPath } : null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-[#A81F24] uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Camera className="w-4 h-4 text-[#F5B800]" />
            <span>Visual Brand Management</span>
          </div>
          <h1 className="text-xl font-bold font-heading text-[#0B2A5B]">
            Campus Media, Photos & Leadership Appearance
          </h1>
          <p className="text-xs text-slate-500">
            Customize and upload real campus photographs, panoramic views, and Dean/R&D Director portraits across the website.
          </p>
        </div>

        {saved && (
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-3.5 py-1.5 rounded-lg text-xs font-bold border border-emerald-300">
            <CheckCircle2 className="w-4 h-4" />
            <span>Changes Saved to Live Site!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-8 text-xs">
        {/* Section 1: Campus Photographs */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#0B2A5B] border-b pb-2 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-[#A81F24]" />
            <span>Institutional Campus Photographs</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Card 1: Main Campus Building */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-xs">Main Campus Research Building Photo</h3>
                  <p className="text-[11px] text-slate-500">Displayed in Hero Section and Facilities Gallery</p>
                </div>
                <button
                  type="button"
                  onClick={() => resetToUploadedDefault('campus_photo_url', '/images/kssem-campus-building.jpg')}
                  className="text-[10px] text-[#A81F24] hover:underline font-semibold"
                >
                  Reset Default
                </button>
              </div>

              {/* Image Preview */}
              <div className="h-48 rounded-xl overflow-hidden bg-slate-900 border border-slate-300 relative shadow-inner">
                <img
                  src={settings.campus_photo_url || '/images/kssem-campus-building.jpg'}
                  alt="Campus Building Preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-1.5 bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer shadow-xs transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload New Building Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'campus_photo_url')}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-slate-600 text-[11px] mb-1">Or Image URL:</label>
                  <input
                    type="text"
                    value={settings.campus_photo_url || ''}
                    onChange={(e) => setSettings({ ...settings, campus_photo_url: e.target.value })}
                    className="w-full px-2.5 py-1.5 border rounded-lg text-xs bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Card 2: Wide Panoramic Campus View */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-xs">Panoramic Campus & Visvesvaraya Block Photo</h3>
                  <p className="text-[11px] text-slate-500">Displayed in Campus Showcase and Department Banners</p>
                </div>
                <button
                  type="button"
                  onClick={() => resetToUploadedDefault('campus_wide_photo_url', '/images/kssem-campus-wide.jpg')}
                  className="text-[10px] text-[#A81F24] hover:underline font-semibold"
                >
                  Reset Default
                </button>
              </div>

              {/* Image Preview */}
              <div className="h-48 rounded-xl overflow-hidden bg-slate-900 border border-slate-300 relative shadow-inner">
                <img
                  src={settings.campus_wide_photo_url || '/images/kssem-campus-wide.jpg'}
                  alt="Wide Campus Panorama Preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-1.5 bg-[#5A0A0F] hover:bg-[#3F060A] text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer shadow-xs transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload New Panorama Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'campus_wide_photo_url')}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-slate-600 text-[11px] mb-1">Or Image URL:</label>
                  <input
                    type="text"
                    value={settings.campus_wide_photo_url || ''}
                    onChange={(e) => setSettings({ ...settings, campus_wide_photo_url: e.target.value })}
                    className="w-full px-2.5 py-1.5 border rounded-lg text-xs bg-white"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Dean & R&D Leadership Portrait & Vision */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#0B2A5B] border-b pb-2 flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-[#A81F24]" />
            <span>Dean & Director (R&D) Leadership Profile</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Dean Photo Upload Frame */}
            <div className="md:col-span-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 text-center">
              <label className="block text-slate-800 font-bold mb-1">Dean Photograph</label>
              
              <div className="w-28 h-28 rounded-2xl overflow-hidden bg-white border-2 border-[#0B2A5B] mx-auto shadow-md flex items-center justify-center">
                {settings.rd_dean_photo_url ? (
                  <img
                    src={settings.rd_dean_photo_url}
                    alt={settings.rd_dean_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-slate-400 text-[10px] flex flex-col items-center p-2">
                    <ImageIcon className="w-8 h-8 text-slate-300 mb-1" />
                    <span>No Portrait</span>
                  </div>
                )}
              </div>

              <div className="space-y-2 pt-1">
                <label className="inline-flex items-center gap-1.5 bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer shadow-xs transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Dean Portrait</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, 'rd_dean_photo_url')}
                    className="hidden"
                  />
                </label>

                {settings.rd_dean_photo_url && (
                  <button
                    type="button"
                    onClick={() => setSettings({ ...settings, rd_dean_photo_url: '' })}
                    className="block mx-auto text-[11px] text-red-600 hover:underline"
                  >
                    Remove Portrait
                  </button>
                )}

                <input
                  type="url"
                  placeholder="Or enter image URL"
                  value={settings.rd_dean_photo_url || ''}
                  onChange={(e) => setSettings({ ...settings, rd_dean_photo_url: e.target.value })}
                  className="w-full px-2 py-1 border rounded-lg text-[11px] bg-white text-center"
                />
              </div>
            </div>

            {/* Dean Details & Message Form */}
            <div className="md:col-span-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Dean / Director Name</label>
                  <input
                    type="text"
                    value={settings.rd_dean_name}
                    onChange={(e) => setSettings({ ...settings, rd_dean_name: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Official Designation Title</label>
                  <input
                    type="text"
                    value={settings.rd_dean_title || ''}
                    onChange={(e) => setSettings({ ...settings, rd_dean_title: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Leadership Vision & Welcome Message</label>
                <textarea
                  rows={4}
                  value={settings.rd_dean_message}
                  onChange={(e) => setSettings({ ...settings, rd_dean_message: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg leading-relaxed"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <button
            type="submit"
            className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow-md transition-colors"
          >
            Save All Visual Media Changes
          </button>
        </div>
      </form>
    </div>
  );
}
