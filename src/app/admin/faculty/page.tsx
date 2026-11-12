'use client';

import React, { useState, useEffect } from 'react';
import { Users, Plus, Edit2, Trash2, Upload, Image as ImageIcon, X } from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { Faculty, Department } from '@/types/database';

export default function AdminFacultyPage() {
  const [facultyList, setFacultyList] = useState<Faculty[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [editingFac, setEditingFac] = useState<Faculty | null>(null);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    setFacultyList(StorageService.getFaculty());
    setDepartments(StorageService.getDepartments());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFac) return;
    StorageService.saveFaculty(editingFac);
    setFacultyList(StorageService.getFaculty());
    setEditingFac(null);
    setIsNew(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this faculty record?')) {
      StorageService.deleteFaculty(id);
      setFacultyList(StorageService.getFaculty());
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingFac) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const dataUrl = evt.target?.result as string;
      setEditingFac({ ...editingFac, photo_url: dataUrl });
    };
    reader.readAsDataURL(file);
  };

  const startNew = () => {
    setIsNew(true);
    setEditingFac({
      id: `fac-${Date.now()}`,
      department_id: departments[0]?.id || 'dept-cse',
      name: '',
      designation: 'Assistant Professor',
      qualification: 'M.Tech, Ph.D.',
      specialization: '',
      research_interests: [],
      email: '',
      phone: '',
      photo_url: '',
      google_scholar_url: '',
      scopus_url: '',
      orcid_url: '',
      is_active: true,
      created_at: new Date().toISOString()
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold font-heading text-[#0B2A5B]">Faculty Management</h1>
          <p className="text-xs text-slate-500">Add, edit, or remove faculty researchers with their profile photographs.</p>
        </div>
        <button
          onClick={startNew}
          className="inline-flex items-center gap-1.5 bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-3.5 py-2 rounded-lg text-xs font-semibold shadow"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Faculty</span>
        </button>
      </div>

      {editingFac && (
        <form onSubmit={handleSave} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5 text-xs">
          <div className="flex items-center justify-between border-b pb-3">
            <h3 className="text-sm font-bold text-[#0B2A5B]">
              {isNew ? 'Register New Faculty Member' : `Edit Profile: ${editingFac.name}`}
            </h3>
            <button
              type="button"
              onClick={() => { setEditingFac(null); setIsNew(false); }}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Faculty Photo Upload & Preview Section */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
            <label className="block text-slate-900 font-bold">
              Faculty Profile Photograph
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <div className="w-20 h-20 rounded-2xl overflow-hidden bg-white border-2 border-slate-300 shadow-xs flex-shrink-0 flex items-center justify-center">
                {editingFac.photo_url ? (
                  <img
                    src={editingFac.photo_url}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center text-slate-400 text-[10px] p-2 flex flex-col items-center">
                    <ImageIcon className="w-6 h-6 mb-1 text-slate-300" />
                    <span>No Photo</span>
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-2 w-full">
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-1.5 bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer shadow-xs transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Photo from Computer</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>

                  {editingFac.photo_url && (
                    <button
                      type="button"
                      onClick={() => setEditingFac({ ...editingFac, photo_url: '' })}
                      className="px-2.5 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold"
                    >
                      Remove Photo
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-slate-500 whitespace-nowrap">Or Image URL:</span>
                  <input
                    type="url"
                    placeholder="https://example.com/photos/professor.jpg"
                    value={editingFac.photo_url || ''}
                    onChange={(e) => setEditingFac({ ...editingFac, photo_url: e.target.value })}
                    className="w-full px-2.5 py-1 border rounded-lg text-xs"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Full Name with Title *</label>
              <input
                type="text"
                required
                value={editingFac.name}
                onChange={(e) => setEditingFac({ ...editingFac, name: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Department *</label>
              <select
                value={editingFac.department_id}
                onChange={(e) => setEditingFac({ ...editingFac, department_id: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg bg-white"
              >
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>{d.name} ({d.code})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Designation *</label>
              <input
                type="text"
                required
                value={editingFac.designation}
                onChange={(e) => setEditingFac({ ...editingFac, designation: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Qualification</label>
              <input
                type="text"
                value={editingFac.qualification}
                onChange={(e) => setEditingFac({ ...editingFac, qualification: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Specialization</label>
              <input
                type="text"
                value={editingFac.specialization}
                onChange={(e) => setEditingFac({ ...editingFac, specialization: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Institutional Email *</label>
              <input
                type="email"
                required
                value={editingFac.email}
                onChange={(e) => setEditingFac({ ...editingFac, email: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Google Scholar URL</label>
              <input
                type="url"
                value={editingFac.google_scholar_url || ''}
                onChange={(e) => setEditingFac({ ...editingFac, google_scholar_url: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Scopus Author URL</label>
              <input
                type="url"
                value={editingFac.scopus_url || ''}
                onChange={(e) => setEditingFac({ ...editingFac, scopus_url: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">ORCID Profile URL</label>
              <input
                type="url"
                value={editingFac.orcid_url || ''}
                onChange={(e) => setEditingFac({ ...editingFac, orcid_url: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-lg font-bold"
            >
              Save Faculty Record
            </button>
            <button
              type="button"
              onClick={() => { setEditingFac(null); setIsNew(false); }}
              className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {facultyList.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-xs">
            Zero faculty registered. Click &quot;Register New Faculty&quot; above or click &quot;Seed Demo Data&quot; in the sidebar.
          </div>
        ) : (
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-700 font-bold border-b">
                <th className="p-3">Photo</th>
                <th className="p-3">Name</th>
                <th className="p-3">Dept</th>
                <th className="p-3">Designation</th>
                <th className="p-3">Specialization</th>
                <th className="p-3">Email</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {facultyList.map((f) => (
                <tr key={f.id} className="hover:bg-slate-50">
                  <td className="p-3">
                    <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center">
                      {f.photo_url ? (
                        <img src={f.photo_url} alt={f.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-[#0B2A5B] text-amber-300 flex items-center justify-center font-bold text-xs font-cinzel">
                          {f.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="p-3 font-bold text-[#0B2A5B]">{f.name}</td>
                  <td className="p-3 font-mono font-semibold text-slate-700">
                    {departments.find(d => d.id === f.department_id)?.code || f.department_id}
                  </td>
                  <td className="p-3 text-slate-600">{f.designation}</td>
                  <td className="p-3 text-slate-600">{f.specialization}</td>
                  <td className="p-3 text-slate-500">{f.email}</td>
                  <td className="p-3 text-right space-x-2">
                    <button
                      onClick={() => { setEditingFac(f); setIsNew(false); }}
                      className="p-1 text-slate-500 hover:text-[#0B2A5B]"
                      title="Edit Profile & Photo"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(f.id)}
                      className="p-1 text-slate-400 hover:text-red-600"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
