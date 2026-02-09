
import React, { useState } from 'react';
import { Outlet, ServiceType, ProductLine } from '../types';
import { SEED_OUTLETS, Icons } from '../constants';

interface AdminProps {
  outlets: Outlet[];
  onUpdate: (outlets: Outlet[]) => void;
}

interface CsvSummary {
  added: number;
  failed: number;
  errors: string[];
}

export default function Admin({ outlets, onUpdate }: AdminProps) {
  const [editing, setEditing] = useState<Outlet | null>(null);
  const [filter, setFilter] = useState('');
  const [csvSummary, setCsvSummary] = useState<CsvSummary | null>(null);

  const filtered = outlets.filter(o =>
    o.name.toLowerCase().includes(filter.toLowerCase()) ||
    o.postcode.includes(filter)
  );

  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const rows = text.split('\n').filter(r => r.trim());
      const newOutlets: Outlet[] = [];
      const errors: string[] = [];

      rows.slice(1).forEach((row, i) => {
        try {
          const cols = row.split(',');
          if (!cols[0]?.trim()) {
            errors.push(`Row ${i + 2}: Missing name`);
            return;
          }
          if (!cols[5] || !cols[6] || isNaN(parseFloat(cols[5])) || isNaN(parseFloat(cols[6]))) {
            errors.push(`Row ${i + 2}: Invalid lat/lng for "${cols[0]?.trim()}"`);
            return;
          }
          newOutlets.push({
            id: `csv-${Date.now()}-${i}`,
            name: cols[0].trim(),
            address: cols[1]?.trim() || '',
            suburb: cols[2]?.trim() || '',
            state: cols[3]?.trim() || '',
            postcode: cols[4]?.trim() || '',
            lat: parseFloat(cols[5]),
            lng: parseFloat(cols[6]),
            phone: cols[7]?.trim() || '',
            email: cols[8]?.trim() || '',
            hours: cols[9]?.trim() || '9-5',
            services: (cols[10]?.split('|').map(s => s.trim()).filter(Boolean) || ['sales']) as ServiceType[],
            product_lines: (cols[11]?.split('|').map(s => s.trim()).filter(Boolean) || ['wood']) as ProductLine[],
            status: 'active',
            has_burn_demos: cols[12]?.trim()?.toLowerCase() === 'true' || cols[12]?.trim() === '1',
            burn_demo_notes: cols[13]?.trim() || '',
          });
        } catch {
          errors.push(`Row ${i + 2}: Parse error`);
        }
      });

      onUpdate([...outlets, ...newOutlets]);
      setCsvSummary({ added: newOutlets.length, failed: errors.length, errors });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const resetData = () => {
    if (confirm('Are you sure you want to reset to demo data? This will overwrite existing changes.')) {
      onUpdate(SEED_OUTLETS);
      setCsvSummary(null);
    }
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const updated = outlets.map(o => o.id === editing.id ? editing : o);
    onUpdate(updated);
    setEditing(null);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-20 font-sans">
      <div className="flex flex-col md:flex-row justify-between items-center glass-panel p-8 rounded-[2rem] border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-amber-500/5 to-transparent pointer-events-none" />
        <div className="relative z-10 mb-6 md:mb-0">
          <h2 className="text-3xl font-bold text-white mb-2">Outlet Management</h2>
          <p className="text-slate-400">Manage {outlets.length} locations across the network.</p>
        </div>
        <div className="flex gap-4 relative z-10">
          <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 hover:shadow-lg">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
            IMPORT CSV
            <input type="file" accept=".csv" className="hidden" onChange={handleCsvUpload} />
          </label>
          <button
            onClick={resetData}
            className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl hover:bg-amber-400 transition-all border border-transparent"
          >
            RESET DEMO DATA
          </button>
        </div>
      </div>

      {csvSummary && (
        <div className="glass-panel rounded-[2rem] p-6 border-white/5">
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <h3 className="font-bold text-white mb-3">CSV Import Summary</h3>
              <div className="flex gap-6 mb-3">
                <span className="text-emerald-400 text-sm font-bold">{csvSummary.added} added</span>
                {csvSummary.failed > 0 && <span className="text-red-400 text-sm font-bold">{csvSummary.failed} failed</span>}
              </div>
              {csvSummary.errors.length > 0 && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 max-h-32 overflow-y-auto">
                  {csvSummary.errors.map((err, i) => (
                    <p key={i} className="text-red-400 text-xs font-mono">{err}</p>
                  ))}
                </div>
              )}
            </div>
            <button onClick={() => setCsvSummary(null)} className="text-slate-500 hover:text-white text-sm">Dismiss</button>
          </div>
        </div>
      )}

      <div className="glass-panel rounded-[2rem] border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5 bg-slate-900/30 flex justify-between items-center">
          <div className="relative w-full max-w-sm group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-amber-500 transition-colors">
              <Icons.Search />
            </span>
            <input
              type="text"
              placeholder="Search name or postcode..."
              className="pl-12 pr-4 py-3 bg-slate-950/50 rounded-xl border border-white/5 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 w-full text-sm text-white placeholder-slate-600 outline-none transition-all"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
          <div className="text-xs font-mono text-slate-500 uppercase tracking-widest hidden md:block">
            System Status: <span className="text-emerald-400">Operational</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-950/50 text-slate-500 text-xs font-bold uppercase tracking-widest">
                <th className="px-8 py-4">Name</th>
                <th className="px-8 py-4">Location</th>
                <th className="px-8 py-4">Postcode</th>
                <th className="px-8 py-4">Services</th>
                <th className="px-8 py-4">Burn Demos</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map(o => (
                <tr key={o.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-8 py-6">
                    <p className="font-bold text-white group-hover:text-amber-500 transition-colors">{o.name}</p>
                    <p className="text-xs text-slate-500 font-mono mt-1">{o.id}</p>
                  </td>
                  <td className="px-8 py-6 text-sm text-slate-400">{o.suburb}, {o.state}</td>
                  <td className="px-8 py-6 text-sm font-medium text-slate-300 font-mono">{o.postcode}</td>
                  <td className="px-8 py-6">
                    <div className="flex gap-1 flex-wrap max-w-[150px]">
                      {o.services.map(s => (
                        <span key={s} className="bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    {o.has_burn_demos ? (
                      <span className="bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                        Yes
                      </span>
                    ) : (
                      <span className="text-slate-600 text-[10px] font-bold uppercase">No</span>
                    )}
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${o.status === 'active'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : 'bg-red-500/10 text-red-400 border-red-500/20'
                      }`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button
                      onClick={() => setEditing({ ...o })}
                      className="text-slate-500 hover:text-white transition-colors text-sm font-bold tracking-wide"
                    >
                      EDIT
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-6">
          <div className="glass-panel border-white/10 rounded-[2rem] p-10 w-full max-w-2xl shadow-2xl relative overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setEditing(null)}
              className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all"
            >
              ✕
            </button>
            <h2 className="text-3xl font-bold mb-8 text-white">Edit Outlet</h2>
            <form onSubmit={saveEdit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Display Name</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-slate-950/50 border border-white/10 text-white rounded-xl focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Postcode</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-slate-950/50 border border-white/10 text-white rounded-xl focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
                    value={editing.postcode}
                    onChange={(e) => setEditing({ ...editing, postcode: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Suburb</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-slate-950/50 border border-white/10 text-white rounded-xl focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
                    value={editing.suburb}
                    onChange={(e) => setEditing({ ...editing, suburb: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Latitude</label>
                  <input
                    type="number" step="any"
                    className="w-full px-5 py-4 bg-slate-950/50 border border-white/10 text-white rounded-xl focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
                    value={editing.lat}
                    onChange={(e) => setEditing({ ...editing, lat: parseFloat(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Longitude</label>
                  <input
                    type="number" step="any"
                    className="w-full px-5 py-4 bg-slate-950/50 border border-white/10 text-white rounded-xl focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
                    value={editing.lng}
                    onChange={(e) => setEditing({ ...editing, lng: parseFloat(e.target.value) })}
                  />
                </div>
              </div>

              {/* Burn Demo Fields */}
              <div className="border-t border-white/5 pt-6">
                <h3 className="text-sm font-bold text-amber-500 uppercase tracking-wider mb-4">Burn Demo Settings</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-4">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Has Burn Demos</label>
                    <button
                      type="button"
                      onClick={() => setEditing({ ...editing, has_burn_demos: !editing.has_burn_demos })}
                      className={`relative w-12 h-6 rounded-full transition-all ${editing.has_burn_demos ? 'bg-amber-500' : 'bg-slate-700'}`}
                    >
                      <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${editing.has_burn_demos ? 'left-6' : 'left-0.5'}`} />
                    </button>
                  </div>
                </div>
                {editing.has_burn_demos && (
                  <div className="mt-4">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Burn Demo Notes</label>
                    <textarea
                      className="w-full px-5 py-4 bg-slate-950/50 border border-white/10 text-white rounded-xl focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all resize-none h-24"
                      value={editing.burn_demo_notes || ''}
                      placeholder="e.g. Live burn demos available Wed-Sat"
                      onChange={(e) => setEditing({ ...editing, burn_demo_notes: e.target.value })}
                    />
                  </div>
                )}
              </div>

              <div className="flex gap-4 mt-8 pt-4 border-t border-white/5">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-amber-500/25 hover:scale-[1.02] transition-all"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-10 py-4 bg-white/5 text-slate-300 rounded-xl font-bold hover:bg-white/10 hover:text-white transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
