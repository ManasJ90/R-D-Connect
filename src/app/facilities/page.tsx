'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  FlaskConical, 
  Search, 
  Filter, 
  LayoutGrid, 
  Table as TableIcon, 
  FileSpreadsheet, 
  Download, 
  Printer, 
  Building2,
  Calendar,
  CheckCircle,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { LabCard } from '@/components/LabCard';
import { equipmentInDepartment } from '@/lib/initial-equipment';
import { departmentSoftware, labSoftware, matchesSoftware } from '@/lib/lab-software';
import { SoftwareList } from '@/components/SoftwareList';
import { FacultySearchInput } from '@/components/FacultySearchInput';
import { Equipment, Department, Lab } from '@/types/database';
import { triggerPrint } from '@/lib/utils';

export default function FacilitiesDirectoryPage() {
  const [equipmentList, setEquipmentList] = useState<Equipment[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [labs, setLabs] = useState<Lab[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');

  useEffect(() => {
    setEquipmentList(StorageService.getEquipment());
    setDepartments(StorageService.getDepartments());
    setLabs(StorageService.getLabs());
    setSelectedDept(new URLSearchParams(window.location.search).get('department') || 'ALL');
  }, []);

  const filteredEquipment = equipmentList.filter((item) => {
    const matchesDept = selectedDept === 'ALL' || equipmentInDepartment(item, selectedDept);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch = 
      item.name.toLowerCase().includes(q) ||
      item.model_make.toLowerCase().includes(q) ||
      item.specifications.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      departments.some(d => equipmentInDepartment(item, d.id) && (d.name + ' ' + d.code).toLowerCase().includes(q));
    return matchesDept && matchesSearch;
  });

  const filteredLabs = labs.filter(lab => {
    const q = searchQuery.trim().toLowerCase();
    const dept = departments.find(d => d.id === lab.department_id);
    return (selectedDept === 'ALL' || lab.department_id === selectedDept) &&
      ([lab.name, lab.description, lab.location, lab.room_number || '', lab.floor || '', dept?.name || '', dept?.code || '']
        .some(value => value.toLowerCase().includes(q)) || matchesSoftware(labSoftware(lab), q));
  });

  const visibleDepartments = departments.filter(dept =>
    (selectedDept === 'ALL' || selectedDept === dept.id) &&
    (!searchQuery.trim() || selectedDept === dept.id || filteredLabs.some(l => l.department_id === dept.id) ||
      filteredEquipment.some(eq => equipmentInDepartment(eq, dept.id)) ||
      matchesSoftware(departmentSoftware(dept.id), searchQuery))
  );

  const getDeptCode = (deptId: string) => {
    const d = departments.find(dep => dep.id === deptId);
    return d ? d.code : deptId;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6 no-print">
          <div>
            <div className="text-xs font-semibold text-[#A81F24] uppercase tracking-wider mb-2">
              Advanced Research Infrastructure
            </div>
            <h1 className="text-3xl font-extrabold font-heading text-[#0B2A5B]">
              Laboratories & Specialized Equipment
            </h1>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl">
              Browse laboratories and specialized equipment by department, with room locations where available.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Toggle: Grid vs Data-Table */}
            <div className="bg-slate-200 p-1 rounded-lg flex items-center gap-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded text-xs font-medium flex items-center gap-1 ${
                  viewMode === 'grid' ? 'bg-white text-[#0B2A5B] shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
                <span className="hidden sm:inline">Grid</span>
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded text-xs font-medium flex items-center gap-1 ${
                  viewMode === 'table' ? 'bg-white text-[#0B2A5B] shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Table View"
              >
                <TableIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Table</span>
              </button>
            </div>

            <button
              onClick={triggerPrint}
              className="inline-flex items-center gap-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-3.5 py-2 rounded-md text-xs font-semibold shadow-2xs transition-colors"
            >
              <Printer className="w-4 h-4 text-[#0B2A5B]" />
              <span>Print Catalog</span>
            </button>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between no-print">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <FacultySearchInput
              type="text"
              placeholder="Search laboratories, equipment, departments, or room numbers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter className="w-4 h-4 text-slate-500" />
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full md:w-64 border border-slate-200 rounded-lg px-3 py-2 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
            >
              <option value="ALL">All Departments</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.code})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 no-print" aria-label="Filter by department">
          <button onClick={() => setSelectedDept('ALL')} className={(selectedDept === 'ALL') ? 'rounded-full bg-[#0B2A5B] px-3 py-1.5 text-xs font-semibold text-white' : 'rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#0B2A5B]'}>All departments</button>
          {departments.map(dept => (
            <button key={dept.id} onClick={() => setSelectedDept(dept.id)} className={(selectedDept === dept.id) ? 'rounded-full bg-[#0B2A5B] px-3 py-1.5 text-xs font-semibold text-white' : 'rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#0B2A5B]'}>
              {dept.code}
            </button>
          ))}
        </div>

        {visibleDepartments.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-600">
            No laboratories or equipment match this view.
          </div>
        )}

        {visibleDepartments.map(dept => {
          const deptLabs = filteredLabs.filter(lab => lab.department_id === dept.id);
          const deptEquipment = filteredEquipment.filter(eq => equipmentInDepartment(eq, dept.id));
          const software = departmentSoftware(dept.id);
          if (selectedDept === 'ALL' && !deptLabs.length && !deptEquipment.length && !software.length) {
            return (
              <details key={dept.id} className="rounded-xl border border-slate-200 bg-white px-5 py-4">
                <summary className="cursor-pointer font-semibold text-[#0B2A5B]">
                  {dept.name} <span className="ml-2 text-xs font-normal text-slate-500">No facilities listed</span>
                </summary>
                <div className="mt-3 text-sm text-slate-600">
                  No laboratories or equipment are currently listed.
                  <Link href={`/departments/${dept.slug}`} className="ml-2 font-semibold text-[#A81F24] hover:underline">Department portal →</Link>
                </div>
              </details>
            );
          }
          return (
            <section key={dept.id} className="space-y-5 rounded-2xl border border-slate-200 bg-slate-100/60 p-4 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#A81F24]">{dept.code}</div>
                  <h2 className="text-2xl font-bold font-heading text-[#0B2A5B]">{dept.name}</h2>
                </div>
                <Link href={`/departments/${dept.slug}`} className="text-sm font-semibold text-[#A81F24] hover:underline">Department portal →</Link>
              </div>
              {software.length > 0 && (
                <div id={`software-${dept.id}`} className="rounded-xl border border-slate-200 bg-white p-4">
                  <SoftwareList software={software} />
                </div>
              )}
              {deptLabs.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-[#0B2A5B]">Laboratories</h3>
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {deptLabs.map(lab => <LabCard key={lab.id} lab={lab} />)}
                  </div>
                </div>
              )}
              {deptEquipment.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-[#0B2A5B]">Specialized equipment</h3>
                  {viewMode === 'grid' ? (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deptEquipment.map((eq) => (
              <div
                key={eq.id}
                className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between"
              >
                <div>
                  {eq.photo_url && <img src={eq.photo_url} alt={eq.name} className="mb-4 aspect-[4/3] w-full rounded-lg bg-slate-100 object-contain" />}
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-[#0B2A5B]/10 text-[#0B2A5B] font-mono text-[11px] font-bold px-2 py-0.5 rounded">
                      {dept.code}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      eq.status === 'available' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {eq.status.replace('_', ' ')}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#0B2A5B] hover:text-[#A81F24] transition-colors leading-snug">
                    {eq.name}
                  </h3>

                  {eq.model_make && <div className="text-xs text-slate-600 mt-2 font-medium">
                    <strong>Model / Make:</strong> {eq.model_make}
                  </div>}

                  {eq.specifications && <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                    {eq.specifications}
                  </p>}

                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                    {eq.location && <span className="inline-block rounded-full bg-amber-100 px-2.5 py-1 font-semibold text-amber-900">{/^[A-Z]\d{3}$/i.test(eq.location) ? `Room ${eq.location}` : eq.location}</span>}
                    {eq.cost && <div><strong>Procurement Cost:</strong> {eq.cost}</div>}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-[#A81F24] font-medium truncate max-w-[170px]" title={eq.booking_contact}>
                    {eq.booking_contact}
                  </span>

                  <Link
                    href={`/facilities/${eq.id}`}
                    className="text-xs font-bold text-[#0B2A5B] hover:text-[#A81F24] flex items-center gap-1 transition-colors"
                  >
                    <span>Spec Sheet</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Data-Table View */
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                  <th className="py-3 px-4">Equipment Name</th>
                  <th className="py-3 px-4">Dept</th>
                  <th className="py-3 px-4">Model & Make</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Booking / Contact</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {deptEquipment.map((eq) => (
                  <tr key={eq.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#0B2A5B]">
                      <Link href={`/facilities/${eq.id}`} className="hover:underline">
                        {eq.name}
                      </Link>
                    </td>
                    <td className="py-3 px-4 font-mono font-semibold text-slate-700">
                      {getDeptCode(eq.department_id)}
                    </td>
                    <td className="py-3 px-4 text-slate-600">{eq.model_make}</td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        eq.status === 'available' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {eq.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-500">{eq.location}</td>
                    <td className="py-3 px-4 text-slate-600">{eq.booking_contact}</td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        href={`/facilities/${eq.id}`}
                        className="text-[#0B2A5B] font-bold hover:text-[#A81F24]"
                      >
                        Profile →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
                </div>
              )}
              {deptLabs.length === 0 && deptEquipment.length === 0 && software.length === 0 && (
                <p className="py-6 text-sm text-slate-600">No laboratories or equipment listed for this department in this view.</p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
