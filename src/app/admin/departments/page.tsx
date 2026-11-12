'use client';

import React, { useState, useEffect } from 'react';
import { Building2, Plus, Edit2, Trash2, CheckCircle2, Upload, ImageIcon, X } from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { Department } from '@/types/database';

export default function AdminDepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    setDepartments(StorageService.getDepartments());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDept) return;
    StorageService.saveDepartment(editingDept);
    setDepartments(StorageService.getDepartments());
    setEditingDept(null);
    setIsNew(false);
  };

  const handleHodPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingDept) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      setEditingDept({ ...editingDept, hod_photo_url: evt.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingDept) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      setEditingDept({ ...editingDept, banner_url: evt.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  const startNew = () => {
    setIsNew(true);
    setEditingDept({
      id: `dept-${Date.now()}`,
      name: '',
      code: '',
      slug: '',
      vision: '',
      mission: '',
      hod_name: '',
      hod_message: '',
      hod_photo_url: '',
      banner_url: '',
      is_active: true,
      sort_order: departments.length + 1,
      thrust_areas: []
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold font-heading text-[#0B2A5B]">Academic Departments Manager</h1>
          <p className="text-xs text-slate-500">Manage all 6 core branches, HOD photographs, and portal banners.</p>
        </div>
        <button
          onClick={startNew}
          className="inline-flex items-center gap-1.5 bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-3.5 py-2 rounded-lg text-xs font-semibold shadow"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Branch / Department</span>
        </button>
      </div>

      {editingDept && (
        <form onSubmit={handleSave} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5 text-xs">
          <div className="flex items-center justify-between border-b pb-3">
            <h3 className="text-sm font-bold text-[#0B2A5B]">
              {isNew ? 'Register New Department' : `Edit Department: ${editingDept.name}`}
            </h3>
            <button
              type="button"
              onClick={() => { setEditingDept(null); setIsNew(false); }}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Department Name *</label>
              <input
                type="text"
                required
                value={editingDept.name}
                onChange={(e) => setEditingDept({ ...editingDept, name: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Code * (e.g. CSE)</label>
              <input
                type="text"
                required
                value={editingDept.code}
                onChange={(e) => setEditingDept({ ...editingDept, code: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Slug * (e.g. cse)</label>
              <input
                type="text"
                required
                value={editingDept.slug}
                onChange={(e) => setEditingDept({ ...editingDept, slug: e.target.value.toLowerCase().trim() })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>

          {/* HOD & Photos Section */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">HOD Full Name</label>
                <input
                  type="text"
                  value={editingDept.hod_name}
                  onChange={(e) => setEditingDept({ ...editingDept, hod_name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">HOD Message Quote</label>
                <input
                  type="text"
                  value={editingDept.hod_message}
                  onChange={(e) => setEditingDept({ ...editingDept, hod_message: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
            </div>

            {/* HOD Photo Upload */}
            <div className="pt-2 border-t border-slate-200">
              <label className="block text-slate-800 font-bold mb-2">HOD Photograph</label>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-white border border-slate-300 flex items-center justify-center flex-shrink-0">
                  {editingDept.hod_photo_url ? (
                    <img src={editingDept.hod_photo_url} alt="HOD Preview" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon className="w-5 h-5 text-slate-300" />
                  )}
                </div>
                <div className="flex-1 space-y-1.5">
                  <label className="inline-flex items-center gap-1.5 bg-[#0B2A5B] text-white px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload HOD Photo</span>
                    <input type="file" accept="image/*" onChange={handleHodPhotoUpload} className="hidden" />
                  </label>
                  <input
                    type="url"
                    placeholder="Or enter HOD photo URL"
                    value={editingDept.hod_photo_url || ''}
                    onChange={(e) => setEditingDept({ ...editingDept, hod_photo_url: e.target.value })}
                    className="w-full px-2.5 py-1 border rounded-lg text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Department Banner Image */}
            <div className="pt-2 border-t border-slate-200">
              <label className="block text-slate-800 font-bold mb-2">Department Banner Image</label>
              <div className="flex items-center gap-4">
                <div className="w-24 h-14 rounded-xl overflow-hidden bg-white border border-slate-300 flex items-center justify-center flex-shrink-0">
                  {editingDept.banner_url ? (
                    <img src={editingDept.banner_url} alt="Banner Preview" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon className="w-5 h-5 text-slate-300" />
                  )}
                </div>
                <div className="flex-1 space-y-1.5">
                  <label className="inline-flex items-center gap-1.5 bg-[#5A0A0F] text-white px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Banner Image</span>
                    <input type="file" accept="image/*" onChange={handleBannerUpload} className="hidden" />
                  </label>
                  <input
                    type="url"
                    placeholder="Or enter department banner URL (defaults to campus wide panorama)"
                    value={editingDept.banner_url || ''}
                    onChange={(e) => setEditingDept({ ...editingDept, banner_url: e.target.value })}
                    className="w-full px-2.5 py-1 border rounded-lg text-xs"
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Vision Statement</label>
            <textarea
              rows={2}
              value={editingDept.vision}
              onChange={(e) => setEditingDept({ ...editingDept, vision: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Mission Statement</label>
            <textarea
              rows={2}
              value={editingDept.mission}
              onChange={(e) => setEditingDept({ ...editingDept, mission: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-lg font-bold"
            >
              Save Department Changes
            </button>
            <button
              type="button"
              onClick={() => { setEditingDept(null); setIsNew(false); }}
              className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-700 font-bold border-b">
              <th className="p-3">HOD</th>
              <th className="p-3">Code</th>
              <th className="p-3">Department Name</th>
              <th className="p-3">HOD Name</th>
              <th className="p-3">Slug / Route</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {departments.map((d) => (
              <tr key={d.id} className="hover:bg-slate-50">
                <td className="p-3">
                  <div className="w-9 h-9 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center">
                    {d.hod_photo_url ? (
                      <img src={d.hod_photo_url} alt={d.hod_name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-[#0B2A5B] text-amber-300 flex items-center justify-center font-bold text-xs font-cinzel">
                        {d.code.slice(0, 2)}
                      </div>
                    )}
                  </div>
                </td>
                <td className="p-3 font-mono font-bold text-[#0B2A5B]">{d.code}</td>
                <td className="p-3 font-semibold text-slate-900">{d.name}</td>
                <td className="p-3 text-slate-600">{d.hod_name}</td>
                <td className="p-3 font-mono text-slate-500">/departments/{d.slug}</td>
                <td className="p-3 text-right">
                  <button
                    onClick={() => { setEditingDept(d); setIsNew(false); }}
                    className="p-1 text-slate-500 hover:text-[#0B2A5B]"
                    title="Edit Department & Photos"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
