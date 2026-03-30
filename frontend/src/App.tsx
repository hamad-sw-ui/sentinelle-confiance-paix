import { BrowserRouter, Routes, Route, NavLink, Navigate, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  Shield,
  Search,
  MapPin,
  BarChart3,
  TreePine,
  BookOpen,
  Menu,
} from "lucide-react";
import { Landing } from "./pages/Landing";
import { Analyze } from "./pages/Analyze";
import { FieldReport } from "./pages/FieldReport";
import { Dashboard } from "./pages/Dashboard";
import { Habitus } from "./pages/Habitus";
import { Examples } from "./pages/Examples";
import { CaseDetail } from "./pages/CaseDetail";

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: "/app/analyser", label: "Analyser", icon: Search },
    { path: "/app/terrain", label: "Signaler un cas", icon: MapPin },
    { path: "/app/dashboard", label: "Tableau de bord", icon: BarChart3 },
    { path: "/app/habitus", label: "7 Habitus", icon: TreePine },
    { path: "/app/exemples", label: "Exemples", icon: BookOpen },
  ];

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-slate-900 border-r border-slate-800 transition-transform duration-200 lg:relative lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center gap-3 border-b border-slate-800 px-4 py-5"
            onClick={() => setSidebarOpen(false)}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-600">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-tight">
                Sentinelle
              </p>
              <p className="text-xs text-amber-400 leading-tight">
                Confiance pour la Paix
              </p>
            </div>
          </NavLink>

          {/* Nav */}
          <nav className="flex-1 space-y-1 px-3 py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive || location.pathname.startsWith(item.path)
                      ? "bg-amber-500/10 text-amber-400"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Footer */}
          <div className="border-t border-slate-800 px-4 py-4">
            <p className="text-xs text-slate-600 leading-relaxed">
              Arbre de Confiance&reg;
              <br />
              Pierre Winicki — TrustInside
            </p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar (mobile) */}
        <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900/50 px-4 py-3 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-amber-500" />
            <span className="text-sm font-bold text-white">Sentinelle</span>
          </div>
          <div className="w-9" />
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="mx-auto max-w-5xl">
            <Routes>
              <Route path="analyser" element={<Analyze />} />
              <Route path="terrain" element={<FieldReport />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="habitus" element={<Habitus />} />
              <Route path="exemples" element={<Examples />} />
              <Route path="cas/:id" element={<CaseDetail />} />
              <Route path="*" element={<Navigate to="analyser" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/app/*" element={<AppLayout />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
