
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { SEED_OUTLETS, SEED_PRODUCTS, SEED_OUTLET_PRODUCTS } from './constants';
import { Outlet, Product, OutletProduct } from './types';
import Dashboard from './pages/Dashboard';
import Concierge from './pages/Concierge';
import Admin from './pages/Admin';
import AdminProducts from './pages/AdminProducts';
import AdminOutletProducts from './pages/AdminOutletProducts';
import ApiTester from './pages/ApiTester';
import Docs from './pages/Docs';
import { Icons } from './constants';

const Sidebar = () => {
  const location = useLocation();
  const menuItems = [
    { path: '/', label: 'Finder', icon: <Icons.Search /> },
    { path: '/concierge', label: 'Concierge', icon: <Icons.Chat /> },
    { path: '/admin', label: 'Outlets', icon: <Icons.Admin /> },
    { path: '/admin/products', label: 'Products', icon: <Icons.Products /> },
    { path: '/admin/outlet-products', label: 'Mappings', icon: <Icons.Link /> },
    { path: '/admin/api-tester', label: 'API Tester', icon: <Icons.TestTube /> },
    { path: '/docs', label: 'API Docs', icon: <Icons.Docs /> },
  ];

  return (
    <div className="w-72 flex-shrink-0 p-6 hidden md:flex flex-col relative z-20">
      <div className="glass-panel h-full rounded-[2rem] p-6 flex flex-col relative overflow-hidden">
        {/* Decorative glow */}
        <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-amber-500/10 to-transparent pointer-events-none" />

        <div className="flex items-center gap-3 mb-12 px-2 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black shadow-lg shadow-amber-500/20">
            <Icons.Fire />
          </div>
          <span className="font-bold text-2xl tracking-tight text-white">Dynamo</span>
        </div>

        <nav className="space-y-1 relative z-10 flex-1 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 group ${isActive
                    ? 'bg-amber-500/10 text-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.1)] border border-amber-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                <div className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                  {item.icon}
                </div>
                <span className="font-medium tracking-wide text-sm">{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_var(--accent-primary)]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto px-2 relative z-10">
          <div className="glass-panel p-5 rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-transparent">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-500 mb-3">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <p className="text-xs font-bold text-amber-500 uppercase mb-1 tracking-wider">PRO TIP</p>
            <p className="text-sm text-slate-300 leading-snug">
              Use the Concierge to find the best fireplace for your home style.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Header = () => (
  <header className="flex items-center justify-between px-8 py-6 sticky top-0 z-30">
    <div className="flex items-center gap-4">
      <div className="glass-panel px-4 py-2 rounded-full flex items-center gap-3">
        <h1 className="text-lg font-bold text-slate-200">Locator</h1>
        <span className="w-px h-4 bg-slate-700" />
        <span className="text-amber-500 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 uppercase tracking-wider">v0.3.0</span>
      </div>
    </div>
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-4">
        <button className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405C18.239 14.862 18 13.626 18 12.5V8a6 6 0 00-6-6H6a6 6 0 00-6 6v4.5c0 1.126-.239 2.362-.905 3.095L0 17h5m5 0v1a3 3 0 11-6 0v-1m9-9h.01M16 10H8" /></svg>
        </button>
        <div className="h-8 w-px bg-slate-800" />
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-white">Admin User</p>
            <p className="text-xs text-amber-500">Super Admin</p>
          </div>
          <button className="w-10 h-10 rounded-full overflow-hidden border-2 border-amber-500/20 shadow-lg shadow-amber-500/10">
            <img src="https://picsum.photos/seed/admin/100" alt="Avatar" className="w-full h-full object-cover" />
          </button>
        </div>
      </div>
    </div>
  </header>
);

export default function App() {
  const [outlets, setOutlets] = useState<Outlet[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [outletProducts, setOutletProducts] = useState<OutletProduct[]>([]);

  // Load initial data
  useEffect(() => {
    const savedOutlets = localStorage.getItem('concierge_outlets');
    const savedProducts = localStorage.getItem('concierge_products');
    const savedOutletProducts = localStorage.getItem('concierge_outlet_products');

    if (savedOutlets) {
      setOutlets(JSON.parse(savedOutlets));
    } else {
      setOutlets(SEED_OUTLETS);
    }

    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(SEED_PRODUCTS);
    }

    if (savedOutletProducts) {
      setOutletProducts(JSON.parse(savedOutletProducts));
    } else {
      setOutletProducts(SEED_OUTLET_PRODUCTS);
    }
  }, []);

  const updateOutlets = (newOutlets: Outlet[]) => {
    setOutlets(newOutlets);
    localStorage.setItem('concierge_outlets', JSON.stringify(newOutlets));
  };

  const updateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('concierge_products', JSON.stringify(newProducts));
  };

  const updateOutletProducts = (newOutletProducts: OutletProduct[]) => {
    setOutletProducts(newOutletProducts);
    localStorage.setItem('concierge_outlet_products', JSON.stringify(newOutletProducts));
  };

  return (
    <HashRouter>
      <div className="flex h-screen bg-soft-gradient text-slate-200 overflow-hidden font-sans selection:bg-amber-500/30">
        <Sidebar />
        <main className="flex-1 flex flex-col min-w-0 relative">
          {/* Background decoration */}
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px] pointer-events-none" />

          <Header />
          <div className="flex-1 overflow-auto p-2 md:p-6 md:pt-0 scroll-smooth">
            <Routes>
              <Route path="/" element={<Dashboard outlets={outlets} products={products} outletProducts={outletProducts} />} />
              <Route path="/concierge" element={<Concierge outlets={outlets} outletProducts={outletProducts} products={products} />} />
              <Route path="/admin" element={<Admin outlets={outlets} onUpdate={updateOutlets} />} />
              <Route path="/admin/products" element={<AdminProducts products={products} onUpdate={updateProducts} />} />
              <Route path="/admin/outlet-products" element={
                <AdminOutletProducts
                  outletProducts={outletProducts}
                  onUpdate={updateOutletProducts}
                  outlets={outlets}
                  products={products}
                />
              } />
              <Route path="/admin/api-tester" element={
                <ApiTester outlets={outlets} products={products} outletProducts={outletProducts} />
              } />
              <Route path="/docs" element={<Docs />} />
            </Routes>
          </div>
        </main>
      </div>
    </HashRouter>
  );
}
