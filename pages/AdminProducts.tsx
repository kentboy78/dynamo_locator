
import React, { useState } from 'react';
import { Product, ProductLine } from '../types';
import { SEED_PRODUCTS, Icons } from '../constants';

interface AdminProductsProps {
  products: Product[];
  onUpdate: (products: Product[]) => void;
}

interface CsvSummary {
  added: number;
  updated: number;
  failed: number;
  errors: string[];
}

export default function AdminProducts({ products, onUpdate }: AdminProductsProps) {
  const [filter, setFilter] = useState('');
  const [editing, setEditing] = useState<Product | null>(null);
  const [adding, setAdding] = useState(false);
  const [csvSummary, setCsvSummary] = useState<CsvSummary | null>(null);
  const [newProduct, setNewProduct] = useState<Product>({ sku: '', name: '', product_line: 'wood', tags: [] });

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(filter.toLowerCase()) ||
    p.sku.toLowerCase().includes(filter.toLowerCase()) ||
    p.product_line.includes(filter.toLowerCase())
  );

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
      const updatedProducts = [...products];

      rows.slice(1).forEach((row, i) => {
        try {
          const cols = row.split(',');
          const sku = cols[0]?.trim();
          const name = cols[1]?.trim();
          const productLine = cols[2]?.trim()?.toLowerCase() as ProductLine;

          if (!sku) { errors.push(`Row ${i + 2}: Missing SKU`); return; }
          if (!name) { errors.push(`Row ${i + 2}: Missing name`); return; }
          if (!['wood', 'gas', 'electric'].includes(productLine)) {
            errors.push(`Row ${i + 2}: Invalid product_line "${cols[2]?.trim()}" for SKU ${sku}`);
            return;
          }

          const tags = cols[3]?.split('|').map(t => t.trim()).filter(Boolean) || [];
          const existing = updatedProducts.findIndex(p => p.sku.toLowerCase() === sku.toLowerCase());

          if (existing >= 0) {
            updatedProducts[existing] = { sku, name, product_line: productLine, tags };
            updated++;
          } else {
            updatedProducts.push({ sku, name, product_line: productLine, tags });
            added++;
          }
        } catch {
          errors.push(`Row ${i + 2}: Parse error`);
        }
      });

      onUpdate(updatedProducts);
      setCsvSummary({ added, updated, failed: errors.length, errors });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const saveEdit = () => {
    if (!editing) return;
    onUpdate(products.map(p => p.sku === editing.sku ? editing : p));
    setEditing(null);
  };

  const saveNew = () => {
    if (!newProduct.sku || !newProduct.name) return;
    if (products.some(p => p.sku.toLowerCase() === newProduct.sku.toLowerCase())) return;
    onUpdate([...products, newProduct]);
    setNewProduct({ sku: '', name: '', product_line: 'wood', tags: [] });
    setAdding(false);
  };

  const deleteProduct = (sku: string) => {
    if (confirm(`Delete product ${sku}?`)) {
      onUpdate(products.filter(p => p.sku !== sku));
    }
  };

  const resetData = () => {
    if (confirm('Reset to demo product data?')) {
      onUpdate(SEED_PRODUCTS);
      setCsvSummary(null);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-20 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center glass-panel p-8 rounded-[2rem] border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-indigo-500/5 to-transparent pointer-events-none" />
        <div className="relative z-10 mb-6 md:mb-0">
          <h2 className="text-3xl font-bold text-white mb-2">Product Catalogue</h2>
          <p className="text-slate-400">{products.length} products in the system.</p>
        </div>
        <div className="flex gap-4 relative z-10">
          <button
            onClick={() => setAdding(true)}
            className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 shadow-lg"
          >
            + ADD PRODUCT
          </button>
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
        CSV format: <span className="text-slate-300">sku, name, product_line, tags (pipe-separated)</span>
        <br />Example: <span className="text-amber-500/70">DYN-W100, Dynamo Blaze 100, wood, freestanding|radiant</span>
      </div>

      {/* Table */}
      <div className="glass-panel rounded-[2rem] border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5 bg-slate-900/30">
          <div className="relative w-full max-w-sm group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-amber-500 transition-colors">
              <Icons.Search />
            </span>
            <input
              type="text"
              placeholder="Search SKU, name, or product line..."
              className="pl-12 pr-4 py-3 bg-slate-950/50 rounded-xl border border-white/5 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 w-full text-sm text-white placeholder-slate-600 outline-none transition-all"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
        </div>

        {products.length === 0 ? (
          <div className="p-16 text-center">
            <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icons.Products />
            </div>
            <p className="text-slate-400 mb-2">No products yet.</p>
            <p className="text-slate-600 text-sm">Add products manually or import a CSV file.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-950/50 text-slate-500 text-xs font-bold uppercase tracking-widest">
                  <th className="px-8 py-4">SKU</th>
                  <th className="px-8 py-4">Name</th>
                  <th className="px-8 py-4">Product Line</th>
                  <th className="px-8 py-4">Tags</th>
                  <th className="px-8 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map(p => (
                  <tr key={p.sku} className="hover:bg-white/5 transition-colors group">
                    <td className="px-8 py-5 font-mono text-sm font-bold text-amber-500">{p.sku}</td>
                    <td className="px-8 py-5 font-bold text-white group-hover:text-amber-500 transition-colors">{p.name}</td>
                    <td className="px-8 py-5">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase border ${
                        p.product_line === 'wood' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                        p.product_line === 'gas' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                        'bg-violet-500/10 text-violet-400 border-violet-500/20'
                      }`}>{p.product_line}</span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex gap-1 flex-wrap">
                        {p.tags?.map(t => (
                          <span key={t} className="bg-slate-800 text-slate-400 text-[10px] px-2 py-0.5 rounded-full">{t}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right space-x-4">
                      <button onClick={() => setEditing({ ...p })} className="text-slate-500 hover:text-white text-sm font-bold">EDIT</button>
                      <button onClick={() => deleteProduct(p.sku)} className="text-slate-600 hover:text-red-400 text-sm font-bold">DEL</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {(editing || adding) && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-6">
          <div className="glass-panel border-white/10 rounded-[2rem] p-10 w-full max-w-lg shadow-2xl relative">
            <button
              onClick={() => { setEditing(null); setAdding(false); }}
              className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all"
            >✕</button>
            <h2 className="text-2xl font-bold mb-8 text-white">{editing ? 'Edit Product' : 'Add Product'}</h2>
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">SKU</label>
                <input
                  type="text"
                  disabled={!!editing}
                  className="w-full px-5 py-4 bg-slate-950/50 border border-white/10 text-white rounded-xl focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all disabled:opacity-50"
                  value={editing ? editing.sku : newProduct.sku}
                  onChange={(e) => editing ? null : setNewProduct({ ...newProduct, sku: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-5 py-4 bg-slate-950/50 border border-white/10 text-white rounded-xl focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
                  value={editing ? editing.name : newProduct.name}
                  onChange={(e) => editing ? setEditing({ ...editing, name: e.target.value }) : setNewProduct({ ...newProduct, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Product Line</label>
                <div className="relative">
                  <select
                    className="w-full px-5 py-4 bg-slate-950/50 border border-white/10 text-white rounded-xl focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none appearance-none"
                    value={editing ? editing.product_line : newProduct.product_line}
                    onChange={(e) => {
                      const val = e.target.value as ProductLine;
                      editing ? setEditing({ ...editing, product_line: val }) : setNewProduct({ ...newProduct, product_line: val });
                    }}
                  >
                    <option value="wood">Wood</option>
                    <option value="gas">Gas</option>
                    <option value="electric">Electric</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Tags (comma separated)</label>
                <input
                  type="text"
                  className="w-full px-5 py-4 bg-slate-950/50 border border-white/10 text-white rounded-xl focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
                  value={editing ? (editing.tags || []).join(', ') : (newProduct.tags || []).join(', ')}
                  onChange={(e) => {
                    const tags = e.target.value.split(',').map(t => t.trim()).filter(Boolean);
                    editing ? setEditing({ ...editing, tags }) : setNewProduct({ ...newProduct, tags });
                  }}
                />
              </div>
              <div className="flex gap-4 pt-4 border-t border-white/5">
                <button
                  onClick={editing ? saveEdit : saveNew}
                  className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-amber-500/25 hover:scale-[1.02] transition-all"
                >
                  {editing ? 'Save Changes' : 'Add Product'}
                </button>
                <button
                  onClick={() => { setEditing(null); setAdding(false); }}
                  className="px-10 py-4 bg-white/5 text-slate-300 rounded-xl font-bold hover:bg-white/10 hover:text-white transition-all"
                >Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
