'use client';

import React, { useState, useEffect } from 'react';
import { FlaskConical, Plus, Edit2, Trash2 } from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { Equipment, Department } from '@/types/database';

export default function AdminEquipmentPage() {
  const [equipmentList, setEquipmentList] = useState<Equipment[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [editingEq, setEditingEq] = useState<Equipment | null>(null);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    setEquipmentList(StorageService.getEquipment());
    setDepartments(StorageService.getDepartments());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEq) return;
    StorageService.saveEquipment(editingEq);
    setEquipmentList(StorageService.getEquipment());
    setEditingEq(null);
    setIsNew(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this equipment entry?')) {
      StorageService.deleteEquipment(id);
      setEquipmentList(StorageService.getEquipment());
    }
  };

  const startNew = () => {
    setIsNew(true);
    setEditingEq({
      id: `eq-${Date.now()}`,
      name: '',
      model_make: '',
      specifications: '',
      department_id: departments[0]?.id || 'dept-civil',
      location: '',
      status: 'available',
      booking_contact: 'lab.incharge@kssem.edu.in'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold font-heading text-[#0B2A5B]">Specialized Equipment Register</h1>
          <p className="text-xs text-slate-500">Log testing apparatus, UTM capacities, compute clusters, and booking rules.</p>
        </div>
        <button
          onClick={startNew}
          className="inline-flex items-center gap-1.5 bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-3.5 py-2 rounded-lg text-xs font-semibold shadow"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Equipment</span>
        </button>
      </div>

      {editingEq && (
        <form onSubmit={handleSave} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
          <h3 className="text-sm font-bold text-[#0B2A5B] border-b pb-2">
            {isNew ? 'Register New Equipment' : `Edit: ${editingEq.name}`}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Equipment Name *</label>
              <input
                type="text"
                required
                value={editingEq.name}
                onChange={(e) => setEditingEq({ ...editingEq, name: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Model & Make *</label>
              <input
                type="text"
                required
                value={editingEq.model_make}
                onChange={(e) => setEditingEq({ ...editingEq, model_make: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Department *</label>
              <select
                value={editingEq.department_id}
                onChange={(e) => setEditingEq({ ...editingEq, department_id: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg bg-white"
              >
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>{d.name} ({d.code})</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Installed Lab / Room Location *</label>
              <input
                type="text"
                required
                value={editingEq.location}
                onChange={(e) => setEditingEq({ ...editingEq, location: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Operational Status</label>
              <select
                value={editingEq.status}
                onChange={(e) => setEditingEq({ ...editingEq, status: e.target.value as any })}
                className="w-full px-3 py-2 border rounded-lg bg-white"
              >
                <option value="available">Available for Testing</option>
                <option value="under_maintenance">Under Maintenance</option>
                  <option value="not_specified">Not Specified</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Booking / Technician Contact *</label>
              <input
                type="text"
                required
                value={editingEq.booking_contact}
                onChange={(e) => setEditingEq({ ...editingEq, booking_contact: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Technical Specifications & Capabilities</label>
            <textarea
              rows={3}
              value={editingEq.specifications}
              onChange={(e) => setEditingEq({ ...editingEq, specifications: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg font-mono text-xs"
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-lg font-bold"
            >
              Save Equipment
            </button>
            <button
              type="button"
              onClick={() => { setEditingEq(null); setIsNew(false); }}
              className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {equipmentList.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-xs">
            Zero equipment listed. Click &quot;Add New Equipment&quot; above or click &quot;Seed Demo Data&quot; in the sidebar.
          </div>
        ) : (
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-700 font-bold border-b">
                <th className="p-3">Equipment</th>
                <th className="p-3">Dept</th>
                <th className="p-3">Make / Model</th>
                <th className="p-3">Status</th>
                <th className="p-3">Location</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {equipmentList.map((eq) => (
                <tr key={eq.id} className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-[#0B2A5B]">{eq.name}</td>
                  <td className="p-3 font-mono font-semibold text-slate-700">
                    {departments.find(d => d.id === eq.department_id)?.code || eq.department_id}
                  </td>
                  <td className="p-3 text-slate-600">{eq.model_make}</td>
                  <td className="p-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      eq.status === 'available' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {eq.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="p-3 text-slate-500">{eq.location}</td>
                  <td className="p-3 text-right space-x-2">
                    <button
                      onClick={() => { setEditingEq(eq); setIsNew(false); }}
                      className="p-1 text-slate-500 hover:text-[#0B2A5B]"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(eq.id)}
                      className="p-1 text-slate-400 hover:text-red-600"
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
