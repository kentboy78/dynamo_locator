
import React from 'react';

export default function Docs() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20 font-sans">
      <div className="glass-panel p-10 rounded-[2rem] border-white/5 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px]" />

        <h2 className="text-3xl font-bold mb-4 tracking-tight text-white relative z-10">API Documentation</h2>
        <p className="text-slate-400 text-lg leading-relaxed relative z-10">
          Dynamo Locator provides a unified routing engine accessible via a simple JSON interface.
          Use these endpoints to integrate fireplace locator logic into your own applications.
        </p>
      </div>

      <section className="space-y-6">
        <div className="flex items-center gap-4">
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-widest">POST</span>
          <code className="text-xl font-bold text-white font-mono">/api/route</code>
        </div>

        <div className="glass-panel rounded-[2rem] border-white/5 overflow-hidden">
          <div className="p-8 border-b border-white/5">
            <h3 className="font-bold text-lg mb-4 text-white">Request Body</h3>
            <div className="bg-slate-950/80 rounded-2xl p-6 text-amber-300 font-mono text-sm overflow-x-auto ring-1 ring-white/5">
              <pre>{`{
  "postcode": "2000",
  "suburb": "Sydney",
  "max_results": 3,
  "intent": "sales",
  "product_line": "wood",
  "requirements": {
    "require_burn_demos": true,
    "product_sku": "DYN-W100",
    "require_on_display": true,
    "require_burn_model": false
  }
}`}</pre>
            </div>
            <div className="mt-6 space-y-3">
              <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Field Reference</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-slate-500 text-xs uppercase tracking-wider">
                      <th className="text-left py-2 pr-4">Field</th>
                      <th className="text-left py-2 pr-4">Type</th>
                      <th className="text-left py-2">Description</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-400">
                    <tr className="border-t border-white/5">
                      <td className="py-2 pr-4 font-mono text-amber-400">postcode</td>
                      <td className="py-2 pr-4">string</td>
                      <td className="py-2">Customer postcode (required)</td>
                    </tr>
                    <tr className="border-t border-white/5">
                      <td className="py-2 pr-4 font-mono text-amber-400">suburb</td>
                      <td className="py-2 pr-4">string?</td>
                      <td className="py-2">Optional suburb name</td>
                    </tr>
                    <tr className="border-t border-white/5">
                      <td className="py-2 pr-4 font-mono text-amber-400">max_results</td>
                      <td className="py-2 pr-4">1|2|3</td>
                      <td className="py-2">Number of results to return</td>
                    </tr>
                    <tr className="border-t border-white/5">
                      <td className="py-2 pr-4 font-mono text-amber-400">intent</td>
                      <td className="py-2 pr-4">string</td>
                      <td className="py-2">"sales" | "parts" | "service"</td>
                    </tr>
                    <tr className="border-t border-white/5">
                      <td className="py-2 pr-4 font-mono text-amber-400">product_line</td>
                      <td className="py-2 pr-4">string</td>
                      <td className="py-2">"any" | "wood" | "gas" | "electric"</td>
                    </tr>
                    <tr className="border-t border-white/5">
                      <td className="py-2 pr-4 font-mono text-amber-400">requirements</td>
                      <td className="py-2 pr-4">object?</td>
                      <td className="py-2">Optional product/burn demo filters (see below)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Requirements Object</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-slate-500 text-xs uppercase tracking-wider">
                      <th className="text-left py-2 pr-4">Field</th>
                      <th className="text-left py-2 pr-4">Type</th>
                      <th className="text-left py-2">Description</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-400">
                    <tr className="border-t border-white/5">
                      <td className="py-2 pr-4 font-mono text-amber-400">require_burn_demos</td>
                      <td className="py-2 pr-4">bool?</td>
                      <td className="py-2">Prefer outlets with live burn demonstrations</td>
                    </tr>
                    <tr className="border-t border-white/5">
                      <td className="py-2 pr-4 font-mono text-amber-400">product_sku</td>
                      <td className="py-2 pr-4">string?</td>
                      <td className="py-2">Filter to outlets carrying this product SKU</td>
                    </tr>
                    <tr className="border-t border-white/5">
                      <td className="py-2 pr-4 font-mono text-amber-400">require_on_display</td>
                      <td className="py-2 pr-4">bool?</td>
                      <td className="py-2">Only outlets with this product on display</td>
                    </tr>
                    <tr className="border-t border-white/5">
                      <td className="py-2 pr-4 font-mono text-amber-400">require_burn_model</td>
                      <td className="py-2 pr-4">bool?</td>
                      <td className="py-2">Only outlets with this product as a burn model</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="p-8">
            <h3 className="font-bold text-lg mb-4 text-white">Response Payload</h3>
            <div className="bg-slate-950/80 rounded-2xl p-6 text-emerald-400 font-mono text-sm overflow-x-auto ring-1 ring-white/5">
              <pre>{`{
  "customer_location": {
    "postcode": "2000",
    "suburb": "Sydney",
    "lat": -33.8688,
    "lng": 151.2093
  },
  "selected_outlet": {
    "id": "1",
    "name": "Sydney Fireplace Boutique",
    "distance_km": 0.5,
    "has_burn_demos": true,
    "burn_demo_notes": "Live demos Wed-Sat",
    "product_match": {
      "product_sku": "DYN-W100",
      "product_name": "Dynamo Blaze 100",
      "on_display": true,
      "burn_model": true,
      "notes": "Main showroom floor"
    }
  },
  "top_outlets": [ ... ],
  "notes": [
    "resolved_via_postcode_centroid",
    "filtered_by_intent:sales",
    "filtered_by_burn_demos",
    "filtered_by_product_sku:DYN-W100"
  ]
}`}</pre>
            </div>
          </div>
        </div>
      </section>

      <div className="glass-panel p-10 rounded-[2rem] border border-amber-500/20 bg-amber-500/5">
        <h3 className="font-bold text-xl mb-6 text-amber-500 flex items-center gap-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          How Ranking Works
        </h3>
        <ul className="space-y-6 text-slate-300">
          <li className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 bg-amber-500/20 text-amber-500 rounded-full flex items-center justify-center font-bold text-sm border border-amber-500/20">1</span>
            <span className="pt-1">Customer location is resolved using the centroid of the provided postcode from our Australian mapping database.</span>
          </li>
          <li className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 bg-amber-500/20 text-amber-500 rounded-full flex items-center justify-center font-bold text-sm border border-amber-500/20">2</span>
            <span className="pt-1">The engine filters all "active" outlets that provide the specific service (Sales, Parts, or Service) and match the requested product line.</span>
          </li>
          <li className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 bg-amber-500/20 text-amber-500 rounded-full flex items-center justify-center font-bold text-sm border border-amber-500/20">3</span>
            <span className="pt-1"><strong>Requirements filtering:</strong> If burn demos are required, outlets without burn demos are excluded. If a product SKU is specified, only outlets carrying that product (with optional on_display / burn_model constraints) are kept.</span>
          </li>
          <li className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 bg-amber-500/20 text-amber-500 rounded-full flex items-center justify-center font-bold text-sm border border-amber-500/20">4</span>
            <span className="pt-1">Distance is calculated using the <strong>Haversine formula</strong> to ensure accuracy over the Earth's curvature.</span>
          </li>
          <li className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 bg-amber-500/20 text-amber-500 rounded-full flex items-center justify-center font-bold text-sm border border-amber-500/20">5</span>
            <span className="pt-1">Results are sorted ascending by distance and truncated to the requested limit. If no outlets matched requirements, the engine falls back to closest outlets and includes a note.</span>
          </li>
        </ul>
      </div>

      <div className="glass-panel p-10 rounded-[2rem] border border-indigo-500/20 bg-indigo-500/5">
        <h3 className="font-bold text-xl mb-6 text-indigo-400 flex items-center gap-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
          Data Models
        </h3>
        <div className="space-y-6 text-sm">
          <div>
            <h4 className="font-bold text-white mb-2">Outlet (extended)</h4>
            <div className="bg-slate-950/80 rounded-xl p-4 font-mono text-indigo-300 text-xs ring-1 ring-white/5">
              <pre>{`+ has_burn_demos: boolean
+ burn_demo_notes?: string`}</pre>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-white mb-2">Product</h4>
            <div className="bg-slate-950/80 rounded-xl p-4 font-mono text-indigo-300 text-xs ring-1 ring-white/5">
              <pre>{`{ sku, name, product_line, tags? }`}</pre>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-white mb-2">OutletProduct (mapping)</h4>
            <div className="bg-slate-950/80 rounded-xl p-4 font-mono text-indigo-300 text-xs ring-1 ring-white/5">
              <pre>{`{ outlet_id, product_sku, on_display, burn_model, notes? }`}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
