'use client';

import React, { useState } from 'react';
import { FileSpreadsheet, Download, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { jsonToCsv, downloadFile, parseCsv } from '@/lib/utils';

export default function AdminImportExportPage() {
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleExport = (collection: 'departments' | 'faculty' | 'equipment' | 'projects' | 'publications') => {
    let data: any[] = [];
    if (collection === 'departments') data = StorageService.getDepartments();
    else if (collection === 'faculty') data = StorageService.getFaculty();
    else if (collection === 'equipment') data = StorageService.getEquipment();
    else if (collection === 'projects') data = StorageService.getProjects();
    else if (collection === 'publications') data = StorageService.getPublications();

    if (data.length === 0) {
      alert(`No records in ${collection} to export.`);
      return;
    }

    const csv = jsonToCsv(data);
    downloadFile(csv, `kssem-${collection}-${new Date().toISOString().slice(0, 10)}.csv`);
    StorageService.logAudit('ADMIN', 'EXPORT', collection, 'bulk', `Exported ${data.length} records as CSV`);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, targetCollection: 'faculty' | 'equipment') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const text = evt.target?.result as string;
        const records = parseCsv(text);
        if (records.length === 0) {
          setImportStatus('Error: CSV file contains no valid rows.');
          return;
        }

        if (targetCollection === 'faculty') {
          records.forEach((r, idx) => {
            StorageService.saveFaculty({
              id: r.id || `fac-imp-${Date.now()}-${idx}`,
              department_id: r.department_id || 'dept-cse',
              name: r.name || 'Faculty Member',
              designation: r.designation || 'Assistant Professor',
              qualification: r.qualification || 'M.Tech',
              specialization: r.specialization || 'Engineering',
              research_interests: r.research_interests ? r.research_interests.split(';') : [],
              email: r.email || `faculty${idx}@kssem.edu.in`,
              phone: r.phone || '',
              google_scholar_url: r.google_scholar_url || '',
              scopus_url: r.scopus_url || '',
              is_active: true,
              created_at: new Date().toISOString()
            });
          });
        } else if (targetCollection === 'equipment') {
          records.forEach((r, idx) => {
            StorageService.saveEquipment({
              id: r.id || `eq-imp-${Date.now()}-${idx}`,
              name: r.name || 'Equipment Apparatus',
              model_make: r.model_make || 'Standard',
              specifications: r.specifications || 'Laboratory testing instrument',
              department_id: r.department_id || 'dept-civil',
              location: r.location || 'Central Lab',
              status: (r.status as any) || 'available',
              booking_contact: r.booking_contact || 'lab@kssem.edu.in'
            });
          });
        }

        setImportStatus(`Successfully parsed and imported ${records.length} records into ${targetCollection}.`);
        StorageService.logAudit('ADMIN', 'IMPORT', targetCollection, 'bulk', `Imported ${records.length} records from CSV`);
      } catch (err: any) {
        setImportStatus(`Import failed: ${err.message}`);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold font-heading text-[#0B2A5B]">Bulk CSV Import & Export Tools</h1>
        <p className="text-xs text-slate-500">Fast batch export and import for faculty directories, equipment lists, and grant audits.</p>
      </div>

      {importStatus && (
        <div className={`p-4 rounded-xl border text-xs flex items-center gap-2 ${
          importStatus.startsWith('Error') || importStatus.startsWith('Import failed')
            ? 'bg-red-50 text-red-800 border-red-200'
            : 'bg-emerald-50 text-emerald-800 border-emerald-200'
        }`}>
          {importStatus.startsWith('Error') ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
          <span>{importStatus}</span>
        </div>
      )}

      {/* Export Cards */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-[#0B2A5B] flex items-center gap-2">
          <Download className="w-5 h-5 text-[#A81F24]" />
          <span>Export Data Collections (CSV / Excel format)</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          <button
            onClick={() => handleExport('departments')}
            className="p-4 rounded-xl border border-slate-200 hover:border-[#0B2A5B] bg-slate-50 text-left transition-colors space-y-1"
          >
            <div className="font-bold text-slate-900 text-xs">Departments Roster</div>
            <div className="text-[11px] text-slate-500">Download active departments and HOD message metadata</div>
          </button>

          <button
            onClick={() => handleExport('faculty')}
            className="p-4 rounded-xl border border-slate-200 hover:border-[#0B2A5B] bg-slate-50 text-left transition-colors space-y-1"
          >
            <div className="font-bold text-slate-900 text-xs">Faculty Register</div>
            <div className="text-[11px] text-slate-500">Download all professors, qualifications & Scholar links</div>
          </button>

          <button
            onClick={() => handleExport('equipment')}
            className="p-4 rounded-xl border border-slate-200 hover:border-[#0B2A5B] bg-slate-50 text-left transition-colors space-y-1"
          >
            <div className="font-bold text-slate-900 text-xs">Equipment Catalog</div>
            <div className="text-[11px] text-slate-500">Export apparatus names, UTM capacities & booking emails</div>
          </button>

          <button
            onClick={() => handleExport('projects')}
            className="p-4 rounded-xl border border-slate-200 hover:border-[#0B2A5B] bg-slate-50 text-left transition-colors space-y-1"
          >
            <div className="font-bold text-slate-900 text-xs">Funded Grants</div>
            <div className="text-[11px] text-slate-500">Export VGST, AICTE, and sanctioned project values</div>
          </button>

          <button
            onClick={() => handleExport('publications')}
            className="p-4 rounded-xl border border-slate-200 hover:border-[#0B2A5B] bg-slate-50 text-left transition-colors space-y-1"
          >
            <div className="font-bold text-slate-900 text-xs">Publications Index</div>
            <div className="text-[11px] text-slate-500">Export Scopus, WoS, and UGC Care paper citations</div>
          </button>
        </div>
      </div>

      {/* Import Section */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-[#0B2A5B] flex items-center gap-2">
          <Upload className="w-5 h-5 text-emerald-600" />
          <span>Bulk Import from CSV Files</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="p-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 space-y-3">
            <h3 className="font-bold text-slate-900 text-xs">Bulk Upload Faculty Roster</h3>
            <p className="text-[11px] text-slate-500">
              CSV file should include headers: name, designation, qualification, specialization, email, department_id.
            </p>
            <input
              type="file"
              accept=".csv"
              onChange={(e) => handleFileUpload(e, 'faculty')}
              className="text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-[#0B2A5B] file:text-white file:font-semibold"
            />
          </div>

          <div className="p-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 space-y-3">
            <h3 className="font-bold text-slate-900 text-xs">Bulk Upload Lab Equipment</h3>
            <p className="text-[11px] text-slate-500">
              CSV file should include headers: name, model_make, specifications, department_id, location, booking_contact.
            </p>
            <input
              type="file"
              accept=".csv"
              onChange={(e) => handleFileUpload(e, 'equipment')}
              className="text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-[#0B2A5B] file:text-white file:font-semibold"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
