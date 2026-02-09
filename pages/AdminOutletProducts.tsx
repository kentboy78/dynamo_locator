
import React, { useState } from 'react';
import { OutletProduct, Outlet, Product } from '../types';
import { SEED_OUTLET_PRODUCTS, Icons } from '../constants';

interface AdminOutletProductsProps {
  outletProducts: OutletProduct[];
  onUpdate: (outletProducts: OutletProduct[]) => void;
  outlets: Outlet[];
  products: Product[];
}

interface CsvSummary {
  added: number;
  updated: number;
  failed: number;
  errors: string[];
}

export default function AdminOutletProducts({ outletProducts, onUpdate, outlets, products }: AdminOutletProductsProps) {
  const [filterOutlet, setFilterOutlet] = useState('');
  const [filterProduct, setFilterProduct] = useState('');
  const [filterOnDisplay, setFilterOnDisplay] = useState<'' | 'true' | 'false'>('');
  const [filterBurnModel, setFilterBurnModel] = useState<'' | 'true' | 'false'>('');
  const [csvSummary, setCsvSummary] = useState<CsvSummary | null>(null);

  const getOutletName = (id: string) => outlets.find(o => o.id === id)?.name || id;
  const getProductName = (sku: string) => products.find(p => p.sku === sku)?.name || sku;

  const filtered = outletProducts.filter(op => {
    if (filterOutlet && !getOutletName(op.outlet_id).toLowerCase().includes(filterOutlet.toLowerCase()) && !op.outlet_id.includes(filterOutlet)) return false;
    if (filterProduct && !getProductName(op.product_sku).toLowerCase().includes(filterProduct.toLowerCase()) && !op.product_sku.toLowerCase().includes(filterProduct.toLowerCase())) return false;
    if (filterOnDisplay === 'true' && !op.on_display) return false;
    if (filterOnDisplay === 'false' && op.on_display) return false;
    if (filterBurnModel === 'true' && !op.burn_model) return false;
    if (filterBurnModel === 'false' && op.burn_model) return false;
    return true;
  });

  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const rows = text.split('\n').filter(r => r.trim());
      const errors: string[] = [];
      let added = 0;
      let updated = 0;
      const updatedMappings = [...outletProducts];

      rows.slice(1).forEach((row, i) => {
        try {
          const cols = row.split(',');
          const outletId = cols[0]?.trim();
          const productSku = cols[1]?.trim();

          if (!outletId) { errors.push(`Row ${i + 2}: Missing outlet_id`); return; }
          if (!productSku) { errors.push(`Row ${i + 2}: Missing product_sku`); return; }

          const outletExists = outlets.some(o => o.id === outletId);
          if (!outletExists) {
            errors.push(`Row ${i + 2}: Outlet ID "${outletId}" not found`);
            return;
          }

          const productExists = products.some(p => p.sku.toLowerCase() === productSku.toLowerCase());
          if (!productExists) {
            errors.push(`Row ${i + 2}: Product SKU "${productSku}" not found`);
            return;
          }

          const onDisplay = cols[2]?.trim()?.toLowerCase() === 'true' || cols[2]?.trim() === '1';
          const burnModel = cols[3]?.trim()?.toLowerCase() === 'true' || cols[3]?.trim() === '1';
          const notes = cols[4]?.trim() || '';

          const existingIdx = updatedMappings.findIndex(
            op => op.outlet_id === outletId && op.product_sku.toLowerCase() === productSku.toLowerCase()
          );

          if (existingIdx >= 0) {
            updatedMappings[existingIdx] = { outlet_id: outletId, product_sku: productSku, on_display: onDisplay, burn_model: burnModel, notes };
            updated++;
          } else {
            updatedMappings.push({ outlet_id: outletId, product_sku: productSku, on_display: onDisplay, burn_model: burnModel, notes });
            added++;
          }
        } catch {
          errors.push(`Row ${i + 2}: Parse error`);
        }
      });

      onUpdate(updatedMappings);
      setCsvSummary({ added, updated, failed: errors.length, errors });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const deleteMapping = (outletId: string, productSku: string) => {
    onUpdate(outletProducts.filter(op => !(op.outlet_id === outletId && op.product_sku === productSku)));
  };

  const resetData = () => {
    if (confirm('Reset to demo outlet-product mappings?')) {
      onUpdate(SEED_OUTLET_PRODUCTS);
      setCsvSummary(null);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-20 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center glass-panel p-8 rounded-[2rem] border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-emerald-500/5 to-transparent pointer-events-none" />
        <div className="relative z-10 mb-6 md:mb-0">
          <h2 className="text-3xl font-bold text-white mb-2">Outlet–Product Mappings</h2>
          <p className="text-slate-400">{outletProducts.length} mappings across {outlets.length} outlets and {products.length} products.</p>
        </div>
        <div className="flex gap-4 relative z-10">
          <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 hover:shadow-lg">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
            IMPORT CSV
            <input type="file" accept=".csv" className="hidden" onChange={handleCsvUpload} />
          </label>
          <button onClick={resetData} className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl hover:bg-amber-400 transition-all">
            RESET
          </button>
        </div>
      </div>

      {/* CSV Summary */}
      {csvSummary && (
        <div className="glass-panel rounded-[2rem] p-6 border-white/5">
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <h3 className="font-bold text-white mb-3">CSV Import Summary</h3>
              <div className="flex gap-6 mb-3">
                <span className="text-emerald-400 text-sm font-bold">{csvSummary.added} added</span>
                <span className="text-blue-400 text-sm font-bold">{csvSummary.updated} updated</span>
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

      {/* CSV Format Hint */}
      <div className="glass-panel rounded-xl p-4 border-white/5 text-xs text-slate-500 font-mono">
        CSV format: <span className="text-slate-300">outlet_id, product_sku, on_display, burn_model, notes</span>
        <br />Example: <span className="text-amber-500/70">1, DYN-W100, true, true, Main showroom floor</span>
      </div>

      {/* Filters */}
      <div className="glass-panel rounded-[2rem] border-white/5 p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Filter by Outlet</label>
            <input
              type="text"
              placeholder="Search outlet..."
              className="w-full px-4 py-3 bg-slate-950/50 rounded-xl border border-white/5 text-sm text-white placeholder-slate-600 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
              value={filterOutlet}
              onChange={(e) => setFilterOutlet(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Filter by Product</label>
            <input
              type="text"
              placeholder="Search SKU or name..."
              className="w-full px-4 py-3 bg-slate-950/50 rounded-xl border border-white/5 text-sm text-white placeholder-slate-600 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
              value={filterProduct}
              onChange={(e) => setFilterProduct(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">On Display</label>
            <div className="relative">
              <select
                className="w-full px-4 py-3 bg-slate-950/50 rounded-xl border border-white/5 text-sm text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none appearance-none"
                value={filterOnDisplay}
                onChange={(e) => setFilterOnDisplay(e.target.value as '' | 'true' | 'false')}
              >
                <option value="">All</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Burn Model</label>
            <div className="relative">
              <select
                className="w-full px-4 py-3 bg-slate-950/50 rounded-xl border border-white/5 text-sm text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none appearance-none"
                value={filterBurnModel}
                onChange={(e) => setFilterBurnModel(e.target.value as '' | 'true' | 'false')}
              >
                <option value="">All</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="glass-panel rounded-[2rem] border-white/5 overflow-hidden">
        {outletProducts.length === 0 ? (
          <div className="p-16 text-center">
            <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icons.Link />
            </div>
            <p className="text-slate-400 mb-2">No outlet-product mappings yet.</p>
            <p className="text-slate-600 text-sm">Import a CSV to map products to outlets.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-950/50 text-slate-500 text-xs font-bold uppercase tracking-widest">
                  <th className="px-6 py-4">Outlet</th>
                  <th className="px-6 py-4">Product SKU</th>
                  <th className="px-6 py-4">Product Name</th>
                  <th className="px-6 py-4 text-center">On Display</th>
                  <th className="px-6 py-4 text-center">Burn Model</th>
                  <th className="px-6 py-4">Notes</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((op, idx) => (
                  <tr key={`${op.outlet_id}-${op.product_sku}-${idx}`} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4">
                      <p className="font-bold text-white text-sm">{getOutletName(op.outlet_id)}</p>
                      <p className="text-[10px] text-slate-500 font-mono">ID: {op.outlet_id}</p>
                    </td>
                    <td className="px-6 py-4 font-mono text-amber-500 text-sm font-bold">{op.product_sku}</td>
                    <td className="px-6 py-4 text-sm text-slate-300">{getProductName(op.product_sku)}</td>
                    <td className="px-6 py-4 text-center">
                      {op.on_display ? (
                        <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-full">YES</span>
                      ) : (
                        <span className="text-slate-600 text-[10px] font-bold">NO</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {op.burn_model ? (
                        <span className="bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-full">YES</span>
                      ) : (
                        <span className="text-slate-600 text-[10px] font-bold">NO</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500 max-w-[200px] truncate">{op.notes || '—'}</td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => deleteMapping(op.outlet_id, op.product_sku)} className="text-slate-600 hover:text-red-400 text-sm font-bold">DEL</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {filtered.length === 0 && outletProducts.length > 0 && (
          <div className="p-10 text-center text-slate-500">No mappings match the current filters.</div>
        )}
      </div>
    </div>
  );
}
