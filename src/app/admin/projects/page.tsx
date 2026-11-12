'use client';

import React, { useState, useEffect } from 'react';
import { BookMarked, FileText, Plus, Trash2 } from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { Project, Publication, Department } from '@/types/database';

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [publications, setPublications] = useState<Publication[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);

  const [newProject, setNewProject] = useState({
    title: '',
    department_id: '',
    principal_investigator_name: '',
    funding_agency: '',
    amount: '',
    status: 'ongoing' as const,
    start_year: 2025,
    description: ''
  });

  const [newPublication, setNewPublication] = useState({
    title: '',
    department_id: '',
    faculty_name: '',
    journal_name: '',
    year: 2025,
    doi: '',
    indexing: 'Scopus' as const
  });

  const [showProjModal, setShowProjModal] = useState(false);
  const [showPubModal, setShowPubModal] = useState(false);

  useEffect(() => {
    setProjects(StorageService.getProjects());
    setPublications(StorageService.getPublications());
    const deps = StorageService.getDepartments();
    setDepartments(deps);
    if (deps.length > 0) {
      setNewProject(p => ({ ...p, department_id: deps[0].id }));
      setNewPublication(pb => ({ ...pb, department_id: deps[0].id }));
    }
  }, []);

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.saveProject({
      ...newProject,
      id: `proj-${Date.now()}`
    });
    setProjects(StorageService.getProjects());
    setShowProjModal(false);
  };

  const handleSavePublication = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.savePublication({
      ...newPublication,
      id: `pub-${Date.now()}`
    });
    setPublications(StorageService.getPublications());
    setShowPubModal(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold font-heading text-[#0B2A5B]">Projects & Publications Administration</h1>
        <p className="text-xs text-slate-500">Log funded research grants (VGST / AICTE) and Scopus indexed publications.</p>
      </div>

      {/* Projects Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#0B2A5B] flex items-center gap-2">
            <BookMarked className="w-5 h-5 text-blue-600" />
            <span>Funded Projects ({projects.length})</span>
          </h2>
          <button
            onClick={() => setShowProjModal(true)}
            className="inline-flex items-center gap-1.5 bg-[#0B2A5B] text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        </div>

        {showProjModal && (
          <form onSubmit={handleSaveProject} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
            <h3 className="font-bold text-[#0B2A5B]">Log New Funded Project</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Funding Agency * (e.g. VGST / AICTE)</label>
                <input
                  type="text"
                  required
                  value={newProject.funding_agency}
                  onChange={(e) => setNewProject({ ...newProject, funding_agency: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Principal Investigator *</label>
                <input
                  type="text"
                  required
                  value={newProject.principal_investigator_name}
                  onChange={(e) => setNewProject({ ...newProject, principal_investigator_name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Sanctioned Amount *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ₹20,00,000"
                  value={newProject.amount}
                  onChange={(e) => setNewProject({ ...newProject, amount: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Department</label>
                <select
                  value={newProject.department_id}
                  onChange={(e) => setNewProject({ ...newProject, department_id: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white"
                >
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>{d.name} ({d.code})</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button type="submit" className="bg-emerald-700 text-white px-4 py-2 rounded-lg font-bold">
                Save Project
              </button>
              <button type="button" onClick={() => setShowProjModal(false)} className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg">
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {projects.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">No projects currently logged.</div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="p-3">Title</th>
                  <th className="p-3">Agency</th>
                  <th className="p-3">PI</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {projects.map((p) => (
                  <tr key={p.id}>
                    <td className="p-3 font-bold text-[#0B2A5B]">{p.title}</td>
                    <td className="p-3 text-slate-700">{p.funding_agency}</td>
                    <td className="p-3 text-slate-600">{p.principal_investigator_name}</td>
                    <td className="p-3 font-semibold text-[#A81F24]">{p.amount}</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => { StorageService.deleteProject(p.id); setProjects(StorageService.getProjects()); }}
                        className="text-slate-400 hover:text-red-600"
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

      {/* Publications Section */}
      <div className="space-y-4 pt-4 border-t border-slate-200">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#0B2A5B] flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#8B1117]" />
            <span>Journal Publications ({publications.length})</span>
          </h2>
          <button
            onClick={() => setShowPubModal(true)}
            className="inline-flex items-center gap-1.5 bg-[#0B2A5B] text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
          >
            <Plus className="w-4 h-4" />
            <span>Add Publication</span>
          </button>
        </div>

        {showPubModal && (
          <form onSubmit={handleSavePublication} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
            <h3 className="font-bold text-[#0B2A5B]">Log New Publication</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Paper Title *</label>
                <input
                  type="text"
                  required
                  value={newPublication.title}
                  onChange={(e) => setNewPublication({ ...newPublication, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Journal Name *</label>
                <input
                  type="text"
                  required
                  value={newPublication.journal_name}
                  onChange={(e) => setNewPublication({ ...newPublication, journal_name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Author / Faculty Name</label>
                <input
                  type="text"
                  value={newPublication.faculty_name}
                  onChange={(e) => setNewPublication({ ...newPublication, faculty_name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Indexing</label>
                <select
                  value={newPublication.indexing}
                  onChange={(e) => setNewPublication({ ...newPublication, indexing: e.target.value as any })}
                  className="w-full px-3 py-2 border rounded-lg bg-white"
                >
                  <option value="Scopus">Scopus</option>
                  <option value="WoS">Web of Science</option>
                  <option value="UGC Care">UGC Care</option>
                  <option value="IEEE">IEEE</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">DOI / Link</label>
                <input
                  type="text"
                  value={newPublication.doi}
                  onChange={(e) => setNewPublication({ ...newPublication, doi: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button type="submit" className="bg-emerald-700 text-white px-4 py-2 rounded-lg font-bold">
                Save Publication
              </button>
              <button type="button" onClick={() => setShowPubModal(false)} className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg">
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {publications.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">No publications currently logged.</div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="p-3">Title</th>
                  <th className="p-3">Journal</th>
                  <th className="p-3">Author</th>
                  <th className="p-3">Indexing</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {publications.map((pb) => (
                  <tr key={pb.id}>
                    <td className="p-3 font-bold text-[#0B2A5B]">{pb.title}</td>
                    <td className="p-3 text-slate-600">{pb.journal_name}</td>
                    <td className="p-3 text-slate-700">{pb.faculty_name}</td>
                    <td className="p-3 font-semibold text-emerald-700">{pb.indexing}</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => { StorageService.deletePublication(pb.id); setPublications(StorageService.getPublications()); }}
                        className="text-slate-400 hover:text-red-600"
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
    </div>
  );
}
