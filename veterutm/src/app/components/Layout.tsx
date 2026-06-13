import { useState } from "react";
import {
  PawPrint, LogOut, Menu, X,
  Users, Calendar, ClipboardList, Clock,
  FileText, Syringe, Pill, FlaskConical, BedDouble,
  Package, ShoppingCart, Receipt, Wallet,
  BarChart2, ChevronDown, ChevronRight
} from "lucide-react";
import type { AuthUser, UserRole } from "./LoginPage";
import { RoleBadge } from "./RoleBadge";

export type PageId =
  | "tutores" | "pacientes" | "agenda" | "sala-espera"
  | "historia" | "plan-sanitario" | "recetario" | "resultados" | "hospitalizacion"
  | "inventario" | "punto-venta" | "facturacion" | "caja"
  | "reportes";

interface NavSection {
  label: string;
  items: { id: PageId; label: string; icon: React.ReactNode; roles: UserRole[] }[];
}

const NAV: NavSection[] = [
  {
    label: "Recepción",
    items: [
      { id: "tutores", label: "Tutores", icon: <Users size={16} />, roles: ["admin", "recepcionista"] },
      { id: "pacientes", label: "Pacientes", icon: <PawPrint size={16} />, roles: ["admin", "recepcionista", "veterinario"] },
      { id: "agenda", label: "Agenda", icon: <Calendar size={16} />, roles: ["admin", "recepcionista", "veterinario"] },
      { id: "sala-espera", label: "Sala de Espera", icon: <Clock size={16} />, roles: ["admin", "recepcionista", "veterinario"] },
    ],
  },
  {
    label: "Médico",
    items: [
      { id: "historia", label: "Historia Clínica", icon: <FileText size={16} />, roles: ["admin", "veterinario"] },
      { id: "plan-sanitario", label: "Plan Sanitario", icon: <Syringe size={16} />, roles: ["admin", "veterinario"] },
      { id: "recetario", label: "Recetario", icon: <Pill size={16} />, roles: ["admin", "veterinario"] },
      { id: "resultados", label: "Resultados", icon: <FlaskConical size={16} />, roles: ["admin", "veterinario"] },
      { id: "hospitalizacion", label: "Hospitalización", icon: <BedDouble size={16} />, roles: ["admin", "veterinario"] },
    ],
  },
  {
    label: "Administración",
    items: [
      { id: "inventario", label: "Inventario", icon: <Package size={16} />, roles: ["admin", "recepcionista"] },
      { id: "punto-venta", label: "Punto de Venta", icon: <ShoppingCart size={16} />, roles: ["admin", "recepcionista"] },
      { id: "facturacion", label: "Facturación", icon: <Receipt size={16} />, roles: ["admin", "recepcionista"] },
      { id: "caja", label: "Caja", icon: <Wallet size={16} />, roles: ["admin", "recepcionista"] },
    ],
  },
  {
    label: "Gerencia",
    items: [
      { id: "reportes", label: "Reportes", icon: <BarChart2 size={16} />, roles: ["admin"] },
    ],
  },
];

interface LayoutProps {
  user: AuthUser;
  onLogout: () => void;
  activePage: PageId;
  onNavigate: (p: PageId) => void;
  children: React.ReactNode;
}

export function Layout({ user, onLogout, activePage, onNavigate, children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggle = (label: string) =>
    setCollapsed((p) => ({ ...p, [label]: !p[label] }));

  const visibleSections = NAV.map((sec) => ({
    ...sec,
    items: sec.items.filter((item) => item.roles.includes(user.role)),
  })).filter((sec) => sec.items.length > 0);

  const firstAvailable = visibleSections[0]?.items[0]?.id;

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 h-16 border-b shrink-0" style={{ borderColor: "var(--border)" }}>
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
          <PawPrint size={16} className="text-white" />
        </div>
        <div>
          <p className="text-foreground font-semibold text-sm leading-tight">VetClínica Pro</p>
          <p className="text-muted-foreground" style={{ fontSize: "11px" }}>Sistema de Gestión</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {visibleSections.map((sec) => (
          <div key={sec.label} className="mb-2">
            <button
              onClick={() => toggle(sec.label)}
              className="w-full flex items-center justify-between px-2 py-1.5 text-muted-foreground hover:text-foreground transition-colors"
              style={{ fontSize: "11px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}
            >
              {sec.label}
              {collapsed[sec.label] ? <ChevronRight size={12} /> : <ChevronDown size={12} />}
            </button>
            {!collapsed[sec.label] && (
              <div className="mt-1 space-y-0.5">
                {sec.items.map((item) => {
                  const active = activePage === item.id || (!visibleSections.some(s => s.items.some(i => i.id === activePage)) && item.id === firstAvailable);
                  return (
                    <button
                      key={item.id}
                      onClick={() => { onNavigate(item.id); setSidebarOpen(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent"
                      }`}
                    >
                      {item.icon}
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="border-t p-4 shrink-0" style={{ borderColor: "var(--border)" }}>
        <div className="mb-3">
          <p className="text-foreground text-sm font-medium truncate">{user.nombre}</p>
          <p className="text-muted-foreground truncate" style={{ fontSize: "12px" }}>{user.email}</p>
        </div>
        <RoleBadge role={user.role} />
        <button
          onClick={onLogout}
          className="mt-3 w-full flex items-center gap-2 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-all text-sm"
        >
          <LogOut size={14} />
          Cerrar sesión
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-60 shrink-0 border-r bg-card flex-col" style={{ borderColor: "var(--border)" }}>
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <aside className="relative z-50 w-64 bg-card flex flex-col">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile topbar */}
        <header className="lg:hidden flex items-center gap-3 px-4 h-14 border-b bg-card shrink-0" style={{ borderColor: "var(--border)" }}>
          <button onClick={() => setSidebarOpen(true)} className="text-muted-foreground hover:text-foreground">
            <Menu size={20} />
          </button>
          <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
            <PawPrint size={14} className="text-white" />
          </div>
          <span className="text-foreground font-medium text-sm">VetClínica Pro</span>
        </header>

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
