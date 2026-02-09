
import React, { useState } from 'react';
import { Outlet, Product, OutletProduct, ServiceType, ProductLine, RouteRequest, RouteResponse, OutletProductMatch } from '../types';
import { findClosestOutlets } from '../services/routingService';
import { Icons } from '../constants';

interface ApiTesterProps {
  outlets: Outlet[];
  products: Product[];
  outletProducts: OutletProduct[];
}

export default function ApiTester({ outlets, products, outletProducts }: ApiTesterProps) {
  const [postcode, setPostcode] = useState('2000');
  const [suburb, setSuburb] = useState('');
  const [intent, setIntent] = useState<ServiceType>('sales');
  const [productLine, setProductLine] = useState<ProductLine>('any');
  const [maxResults, setMaxResults] = useState<1 | 2 | 3>(3);
  const [requireBurnDemos, setRequireBurnDemos] = useState(false);
  const [productSku, setProductSku] = useState('');
  const [requireOnDisplay, setRequireOnDisplay] = useState(false);
  const [requireBurnModel, setRequireBurnModel] = useState(false);
  const [results, setResults] = useState<RouteResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [requestJson, setRequestJson] = useState('');

  const handleTest = () => {
    setLoading(true);
    const request: RouteRequest = {
      postcode,
      suburb: suburb || undefined,
      max_results: maxResults,
      intent,
      product_line: productLine,
      requirements: {
        require_burn_demos: requireBurnDemos || undefined,
        product_sku: productSku || undefined,
        require_on_display: requireOnDisplay || undefined,
        require_burn_model: requireBurnModel || undefined,
      }
    };

    // Clean undefined fields from requirements
    if (!request.requirements?.require_burn_demos && !request.requirements?.product_sku) {
      delete request.requirements;
    }

    setRequestJson(JSON.stringify(request, null, 2));

    setTimeout(() => {
      const resp = findClosestOutlets(request, outlets, outletProducts, products);
      setResults(resp);
      setLoading(false);
    }, 400);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-20 font-sans">
      {/* Header */}
      <div className="glass-panel p-8 rounded-[2rem] border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-violet-500/5 to-transparent pointer-events-none" />
        <div className="relative z-10">
          <h2 className="text-3xl font-bold text-white mb-2">API Route Tester</h2>
          <p className="text-slate-400">Test the routing engine with all filters including burn demos and product requirements.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Request Builder */}
        <div className="space-y-6">
          <div className="glass-panel rounded-[2rem] p-8 border-white/5">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-bold">POST</span>
              /api/route
            </h3>

            <div className="space-y-5">
              {/* Basic fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Postcode</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 text-white placeholder-slate-600 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none" value={postcode} onChange={(e) => setPostcode(e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Suburb (opt)</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 text-white placeholder-slate-600 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none" value={suburb} onChange={(e) => setSuburb(e.target.value)} placeholder="optional" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Intent</label>
                  <div className="relative">
                    <select className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none appearance-none" value={intent} onChange={(e) => setIntent(e.target.value as ServiceType)}>
                      <option value="sales">Sales</option>
                      <option value="parts">Parts</option>
                      <option value="service">Service</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg></div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Product Line</label>
                  <div className="relative">
                    <select className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none appearance-none" value={productLine} onChange={(e) => setProductLine(e.target.value as ProductLine)}>
                      <option value="any">Any</option>
                      <option value="wood">Wood</option>
                      <option value="gas">Gas</option>
                      <option value="electric">Electric</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg></div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Max Results</label>
                <div className="flex gap-2 bg-slate-900/50 p-1 rounded-xl border border-slate-700/50">
                  {[1, 2, 3].map((n) => (
                    <button key={n} type="button" onClick={() => setMaxResults(n as 1 | 2 | 3)} className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${maxResults === n ? 'bg-amber-500 text-slate-900 shadow-lg' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}>{n}</button>
                  ))}
                </div>
              </div>

              {/* Requirements section */}
              <div className="border-t border-white/5 pt-5">
                <h4 className="text-sm font-bold text-amber-500 uppercase tracking-wider mb-4">Requirements (Optional)</h4>

                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-slate-900/30 p-4 rounded-xl border border-white/5">
                    <div>
                      <p className="text-sm font-bold text-white">Require Burn Demos</p>
                      <p className="text-xs text-slate-500">Only show outlets with live burn demonstrations</p>
                    </div>
                    <button type="button" onClick={() => setRequireBurnDemos(!requireBurnDemos)} className={`relative w-12 h-6 rounded-full transition-all ${requireBurnDemos ? 'bg-amber-500' : 'bg-slate-700'}`}>
                      <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${requireBurnDemos ? 'left-6' : 'left-0.5'}`} />
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Product SKU (optional)</label>
                    <div className="relative">
                      <select
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none appearance-none"
                        value={productSku}
                        onChange={(e) => setProductSku(e.target.value)}
                      >
                        <option value="">None — no product filter</option>
                        {products.map(p => (
                          <option key={p.sku} value={p.sku}>{p.sku} — {p.name}</option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg></div>
                    </div>
                  </div>

                  {productSku && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center justify-between bg-slate-900/30 p-4 rounded-xl border border-white/5">
                        <p className="text-sm font-bold text-white">On Display</p>
                        <button type="button" onClick={() => setRequireOnDisplay(!requireOnDisplay)} className={`relative w-12 h-6 rounded-full transition-all ${requireOnDisplay ? 'bg-emerald-500' : 'bg-slate-700'}`}>
                          <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${requireOnDisplay ? 'left-6' : 'left-0.5'}`} />
                        </button>
                      </div>
                      <div className="flex items-center justify-between bg-slate-900/30 p-4 rounded-xl border border-white/5">
                        <p className="text-sm font-bold text-white">Burn Model</p>
                        <button type="button" onClick={() => setRequireBurnModel(!requireBurnModel)} className={`relative w-12 h-6 rounded-full transition-all ${requireBurnModel ? 'bg-amber-500' : 'bg-slate-700'}`}>
                          <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${requireBurnModel ? 'left-6' : 'left-0.5'}`} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <button onClick={handleTest} disabled={loading || !postcode} className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-amber-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2">
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                    <span>Testing...</span>
                  </div>
                ) : 'Send Test Request'}
              </button>
            </div>
          </div>

          {/* Request JSON */}
          {requestJson && (
            <div className="glass-panel rounded-[2rem] p-6 border-white/5">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Request JSON</h4>
              <pre className="bg-slate-950/80 rounded-xl p-5 text-amber-300 font-mono text-xs overflow-x-auto ring-1 ring-white/5">{requestJson}</pre>
            </div>
          )}
        </div>

        {/* Results Panel */}
        <div className="space-y-6">
          {!results && !loading && (
            <div className="glass-panel rounded-[2rem] p-8 border-white/5 min-h-[400px] flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center mb-6 neon-border">
                <div className="text-slate-400 transform scale-150"><Icons.TestTube /></div>
              </div>
              <p className="text-lg text-slate-400 font-medium">Configure and send a test request</p>
              <p className="text-sm text-slate-600 mt-1">Results will appear here</p>
            </div>
          )}

          {loading && (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-40 bg-slate-800/50 animate-pulse rounded-3xl border border-white/5" />
              ))}
            </div>
          )}

          {results && (
            <>
              {/* Notes / Warnings */}
              {results.notes.filter(n => n.startsWith('fallback')).length > 0 && (
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-[2rem] p-6">
                  <h4 className="text-amber-500 font-bold text-sm mb-2">Fallback Applied</h4>
                  {results.notes.filter(n => n.startsWith('fallback')).map((n, i) => (
                    <p key={i} className="text-amber-400/80 text-sm">{n.replace('fallback: ', '')}</p>
                  ))}
                </div>
              )}

              {/* Ranked results */}
              <div className="space-y-4">
                {results.top_outlets.map((outlet, idx) => {
                  const pm = (outlet as Outlet & { product_match?: OutletProductMatch }).product_match;
                  return (
                    <div key={outlet.id} className="group relative glass-panel rounded-[2rem] p-6 border-white/5 hover:border-amber-500/50 transition-all overflow-hidden">
                      <div className="absolute top-0 right-0 bg-amber-500 text-slate-900 px-6 py-2 rounded-bl-3xl font-bold text-lg shadow-lg shadow-amber-500/20">
                        #{idx + 1}
                      </div>

                      <div className="flex flex-col gap-4">
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-amber-500 transition-colors">{outlet.name}</h3>
                          <p className="text-slate-400 text-sm">{outlet.suburb}, {outlet.state} {outlet.postcode}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-slate-950/30 p-3 rounded-xl border border-white/5">
                            <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Distance</p>
                            <p className="font-bold text-white text-lg">{outlet.distance_km} km</p>
                          </div>
                          <div className="bg-slate-950/30 p-3 rounded-xl border border-white/5">
                            <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Burn Demos</p>
                            <p className={`font-bold text-sm ${outlet.has_burn_demos ? 'text-amber-400' : 'text-slate-600'}`}>
                              {outlet.has_burn_demos ? 'Available' : 'Not available'}
                            </p>
                            {outlet.burn_demo_notes && (
                              <p className="text-[10px] text-slate-500 mt-1">{outlet.burn_demo_notes}</p>
                            )}
                          </div>
                        </div>

                        {/* Product match info */}
                        {pm && (
                          <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-4">
                            <p className="text-[10px] text-indigo-400 uppercase font-bold mb-2">Product Match: {pm.product_name || pm.product_sku}</p>
                            <div className="flex gap-3">
                              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${pm.on_display ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-slate-800 text-slate-500 border-slate-700'}`}>
                                On Display: {pm.on_display ? 'Yes' : 'No'}
                              </span>
                              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${pm.burn_model ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-slate-800 text-slate-500 border-slate-700'}`}>
                                Burn Model: {pm.burn_model ? 'Yes' : 'No'}
                              </span>
                            </div>
                            {pm.notes && <p className="text-xs text-slate-500 mt-2">{pm.notes}</p>}
                          </div>
                        )}

                        <div className="flex gap-2 flex-wrap">
                          {outlet.services.map(s => (
                            <span key={s} className="bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">{s}</span>
                          ))}
                          {outlet.product_lines.filter(pl => pl !== 'any').map(pl => (
                            <span key={pl} className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border ${
                              pl === 'wood' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                              pl === 'gas' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                              'bg-violet-500/10 text-violet-400 border-violet-500/20'
                            }`}>{pl}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {results.top_outlets.length === 0 && (
                  <div className="glass-panel rounded-[2rem] p-10 border-white/5 text-center">
                    <p className="text-slate-400">No outlets found matching those criteria.</p>
                  </div>
                )}
              </div>

              {/* Debug notes */}
              <div className="glass-panel rounded-[2rem] p-6 border-white/5">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Engine Notes</h4>
                <div className="space-y-1">
                  {results.notes.map((note, i) => (
                    <p key={i} className={`text-xs font-mono ${note.startsWith('fallback') ? 'text-amber-400' : 'text-slate-500'}`}>{note}</p>
                  ))}
                </div>
              </div>

              {/* Full response JSON */}
              <div className="glass-panel rounded-[2rem] p-6 border-white/5">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Response JSON</h4>
                <pre className="bg-slate-950/80 rounded-xl p-5 text-emerald-400 font-mono text-xs overflow-x-auto ring-1 ring-white/5 max-h-96 overflow-y-auto">{JSON.stringify(results, null, 2)}</pre>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
