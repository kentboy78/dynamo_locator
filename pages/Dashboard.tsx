
import React, { useState } from 'react';
import { Outlet, Product, OutletProduct, ServiceType, ProductLine, RouteResponse, OutletProductMatch } from '../types';
import { findClosestOutlets } from '../services/routingService';
import { Icons } from '../constants';

interface DashboardProps {
  outlets: Outlet[];
  products: Product[];
  outletProducts: OutletProduct[];
}

export default function Dashboard({ outlets, products, outletProducts }: DashboardProps) {
  const [postcode, setPostcode] = useState('');
  const [suburb, setSuburb] = useState('');
  const [intent, setIntent] = useState<ServiceType>('sales');
  const [productLine, setProductLine] = useState<ProductLine>('any');
  const [maxResults, setMaxResults] = useState<1 | 2 | 3>(3);
  const [requireBurnDemos, setRequireBurnDemos] = useState(false);
  const [productSku, setProductSku] = useState('');
  const [results, setResults] = useState<RouteResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postcode) return;

    setLoading(true);
    setTimeout(() => {
      const resp = findClosestOutlets({
        postcode,
        suburb,
        intent,
        product_line: productLine,
        max_results: maxResults,
        requirements: {
          require_burn_demos: requireBurnDemos || undefined,
          product_sku: productSku || undefined,
        }
      }, outlets, outletProducts, products);
      setResults(resp);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Search Panel */}
      <div className="lg:col-span-5 space-y-6">
        <div className="glass-panel rounded-[2rem] p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-all" />

          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
            <span className="p-2 rounded-lg bg-amber-500/10 text-amber-500"><Icons.Location /></span>
            Find Nearest Outlets
          </h2>

          <form onSubmit={handleSearch} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Postcode</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2000"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 text-white placeholder-slate-600 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all outline-none"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                />
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Suburb (Opt)</label>
                <input
                  type="text"
                  placeholder="e.g. Sydney"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 text-white placeholder-slate-600 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all outline-none"
                  value={suburb}
                  onChange={(e) => setSuburb(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">I need...</label>
                <div className="relative">
                  <select
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all outline-none appearance-none"
                    value={intent}
                    onChange={(e) => setIntent(e.target.value as ServiceType)}
                  >
                    <option value="sales">Sales & Display</option>
                    <option value="parts">Spare Parts</option>
                    <option value="service">Repair/Service</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Product Line</label>
                <div className="relative">
                  <select
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all outline-none appearance-none"
                    value={productLine}
                    onChange={(e) => setProductLine(e.target.value as ProductLine)}
                  >
                    <option value="any">All Types</option>
                    <option value="wood">Wood Burning</option>
                    <option value="gas">Gas Fireplace</option>
                    <option value="electric">Electric/Modern</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
            </div>

            {/* New: product & burn demo filters */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Specific Model</label>
                <div className="relative">
                  <select
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all outline-none appearance-none text-sm"
                    value={productSku}
                    onChange={(e) => setProductSku(e.target.value)}
                  >
                    <option value="">Any model</option>
                    {products.map(p => (
                      <option key={p.sku} value={p.sku}>{p.name}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
              <div className="flex items-end pb-1">
                <button
                  type="button"
                  onClick={() => setRequireBurnDemos(!requireBurnDemos)}
                  className={`w-full px-4 py-3 rounded-xl text-sm font-bold transition-all border ${requireBurnDemos
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                    : 'bg-slate-900/50 border-slate-700 text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {requireBurnDemos ? 'Burn Demos Required' : 'Burn Demos: Optional'}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Max Results</label>
              <div className="flex gap-2 bg-slate-900/50 p-1 rounded-xl border border-slate-700/50">
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setMaxResults(n as 1 | 2 | 3)}
                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${maxResults === n
                        ? 'bg-amber-500 text-slate-900 shadow-lg'
                        : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
                      }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-amber-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                  <span>Searching...</span>
                </div>
              ) : 'Find Closest Outlets'}
            </button>
          </form>
        </div>

        {results && (
          <div className="glass-panel rounded-[2rem] p-8 border-amber-500/20 bg-amber-500/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-xs font-bold text-amber-500 uppercase mb-6 tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              Lead Summary
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-slate-900/30 p-4 rounded-xl border border-white/5">
                <span className="text-slate-400 text-sm">Customer Postcode</span>
                <span className="font-bold font-mono text-amber-500">{results.customer_location.postcode}</span>
              </div>
              <div className="flex justify-between items-center bg-slate-900/30 p-4 rounded-xl border border-white/5">
                <span className="text-slate-400 text-sm">Primary Match</span>
                <span className="font-bold text-white">{results.selected_outlet?.name || 'None Found'}</span>
              </div>
              <div className="flex justify-between items-center bg-slate-900/30 p-4 rounded-xl border border-white/5">
                <span className="text-slate-400 text-sm">Distance</span>
                <span className="font-bold text-white">{results.selected_outlet?.distance_km} km</span>
              </div>
              {results.selected_outlet?.has_burn_demos && (
                <div className="flex justify-between items-center bg-amber-500/5 p-4 rounded-xl border border-amber-500/10">
                  <span className="text-slate-400 text-sm">Burn Demos</span>
                  <span className="font-bold text-amber-400 text-sm">Available</span>
                </div>
              )}
            </div>
            {results.notes.filter(n => n.startsWith('fallback')).length > 0 && (
              <div className="mt-4 bg-amber-500/10 border border-amber-500/20 rounded-xl p-3">
                {results.notes.filter(n => n.startsWith('fallback')).map((n, i) => (
                  <p key={i} className="text-amber-400/80 text-xs">{n.replace('fallback: ', '')}</p>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Results Panel */}
      <div className="lg:col-span-7 space-y-6">
        <div className="glass-panel rounded-[2rem] p-8 min-h-[600px] flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-white">Closest Outlets</h2>
            {results && (
              <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold">
                {results.top_outlets.length} locations found
              </span>
            )}
          </div>

          {!results && !loading && (
            <div className="flex-1 flex flex-col items-center justify-center py-20 text-center opacity-30">
              <div className="w-24 h-24 bg-slate-800 rounded-3xl flex items-center justify-center mb-6 neon-border">
                <div className="text-slate-400 transform scale-150">
                  <Icons.Location />
                </div>
              </div>
              <p className="text-xl font-medium text-slate-400">Enter a postcode to start the locator</p>
            </div>
          )}

          {loading && (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-32 bg-slate-800/50 animate-pulse rounded-3xl border border-white/5" />
              ))}
            </div>
          )}

          <div className="space-y-4">
            {results?.top_outlets.map((outlet, idx) => {
              const pm = (outlet as Outlet & { product_match?: OutletProductMatch }).product_match;
              return (
                <div
                  key={outlet.id}
                  className="group relative bg-slate-900/40 rounded-3xl p-6 border border-white/5 hover:border-amber-500/50 hover:bg-slate-900/60 transition-all cursor-pointer overflow-hidden"
                >
                  <div className="absolute top-0 right-0 bg-amber-500 text-slate-900 px-6 py-2 rounded-bl-3xl font-bold text-lg shadow-lg shadow-amber-500/20">
                    #{idx + 1}
                  </div>

                  <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-amber-500/10 rounded-full blur-[50px] group-hover:bg-amber-500/20 transition-all pointer-events-none" />

                  <div className="flex flex-col md:flex-row gap-6 relative z-10">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white group-hover:text-amber-500 transition-colors mb-1">
                        {outlet.name}
                      </h3>
                      <p className="text-slate-400 text-sm mb-4">
                        {outlet.suburb}, {outlet.state} {outlet.postcode}
                      </p>

                      <div className="grid grid-cols-2 gap-4 text-sm mt-4">
                        <div className="bg-slate-950/30 p-3 rounded-xl border border-white/5">
                          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight mb-1">Contact</p>
                          <p className="font-medium text-slate-300">{outlet.phone}</p>
                        </div>
                        <div className="bg-slate-950/30 p-3 rounded-xl border border-white/5">
                          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight mb-1">Burn Demos</p>
                          <p className={`font-medium text-sm ${outlet.has_burn_demos ? 'text-amber-400' : 'text-slate-600'}`}>
                            {outlet.has_burn_demos ? 'Available' : 'None'}
                          </p>
                        </div>
                      </div>

                      {/* Product match badge */}
                      {pm && (
                        <div className="mt-3 flex gap-2 items-center">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${pm.on_display ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-slate-800 text-slate-500 border-slate-700'}`}>
                            {pm.on_display ? 'On Display' : 'Not on Display'}
                          </span>
                          {pm.burn_model && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">Burn Model</span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col justify-center items-end border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 min-w-[140px]">
                      <span className="text-4xl font-bold text-white tracking-tighter">{outlet.distance_km}</span>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Kilometers</span>
                      <button className="w-full bg-white text-slate-900 text-xs font-bold py-2.5 px-6 rounded-full hover:bg-amber-500 hover:text-white transition-all shadow-lg hover:shadow-amber-500/25">
                        GET DIRECTIONS
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {results && results.top_outlets.length === 0 && (
              <div className="text-center py-20 bg-slate-900/30 rounded-3xl border border-white/5 border-dashed">
                <p className="text-slate-400">No active outlets found matching those criteria nearby.</p>
              </div>
            )}
          </div>

          {/* Mini map placeholder */}
          <div className="mt-8 h-48 bg-slate-900 rounded-[2rem] relative overflow-hidden flex items-center justify-center border border-white/5 group ring-1 ring-white/5 hover:ring-amber-500/30 transition-all">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>

            <div className="text-slate-500 text-sm font-medium flex flex-col items-center">
              <span className="p-3 bg-slate-800 rounded-full mb-2 shadow-lg"><Icons.Location /></span>
              <span className="mt-2 text-xs uppercase tracking-widest font-bold">Interactive Map</span>
            </div>
            {results?.top_outlets.map((o, idx) => (
              <div
                key={o.id}
                className="absolute w-3 h-3 bg-amber-500 rounded-full border-2 border-slate-900 shadow-[0_0_10px_rgba(245,158,11,1)] animate-pulse"
                style={{ top: `${30 + idx * 15}%`, left: `${40 + idx * 10}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
