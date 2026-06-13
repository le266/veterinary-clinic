import {
  PawPrint, LogOut, ShieldCheck, Stethoscope, ClipboardList,
  Calendar, FileText, Package, BarChart2, Users, Syringe, Receipt, Lock
} from "lucide-react";
import type { AuthUser, UserRole } from "./LoginPage";
import { RoleBadge } from "./RoleBadge";

interface DashboardProps {
  user: AuthUser;
  onLogout: () => void;
}

interface ModuleCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  layer: string;
  allowedRoles: UserRole[];
  color: string;
  bgColor: string;
}

const MODULES: ModuleCard[] = [
  {
    icon: <Users size={22} />,
    title: "Registro de Tutores",
    description: "Gestión de dueños y sus mascotas",
    layer: "Capa 2 — Recepción",
    allowedRoles: ["admin", "recepcionista"],
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: <Calendar size={22} />,
    title: "Agenda / Citas",
    description: "Calendario de consultas, baños y cirugías",
    layer: "Capa 2 — Recepción",
    allowedRoles: ["admin", "veterinario", "recepcionista"],
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
  },
  {
    icon: <FileText size={22} />,
    title: "Historia Clínica",
    description: "Triaje, diagnósticos y planes de tratamiento",
    layer: "Capa 3 — Médico",
    allowedRoles: ["admin", "veterinario"],
    color: "text-teal-600",
    bgColor: "bg-teal-50",
  },
  {
    icon: <Syringe size={22} />,
    title: "Plan Sanitario",
    description: "Vacunas, desparasitaciones y alertas",
    layer: "Capa 3 — Médico",
    allowedRoles: ["admin", "veterinario"],
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
  },
  {
    icon: <Package size={22} />,
    title: "Inventario / Farmacia",
    description: "Control de stock y alertas de productos",
    layer: "Capa 4 — Administración",
    allowedRoles: ["admin", "recepcionista"],
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    icon: <Receipt size={22} />,
    title: "Facturación y Caja",
    description: "Cobros, recibos y cierre diario",
    layer: "Capa 4 — Administración",
    allowedRoles: ["admin", "recepcionista"],
    color: "text-rose-600",
    bgColor: "bg-rose-50",
  },
  {
    icon: <BarChart2 size={22} />,
    title: "Reportes y Gerencia",
    description: "Estadísticas, ingresos y rendimiento",
    layer: "Capa 5 — Gerencia",
    allowedRoles: ["admin"],
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
];

const ROLE_HEADER: Record<UserRole, { icon: React.ReactNode; greeting: string; subtitle: string }> = {
  admin: {
    icon: <ShieldCheck size={18} />,
    greeting: "Panel de Administración",
    subtitle: "Tienes acceso completo a todos los módulos del sistema.",
  },
  veterinario: {
    icon: <Stethoscope size={18} />,
    greeting: "Panel Médico",
    subtitle: "Acceso a agenda, historiales clínicos y planes sanitarios.",
  },
  recepcionista: {
    icon: <ClipboardList size={18} />,
    greeting: "Panel de Recepción",
    subtitle: "Gestiona citas, clientes y cobros básicos.",
  },
};

export function Dashboard({ user, onLogout }: DashboardProps) {
  const header = ROLE_HEADER[user.role];
  const accessible = MODULES.filter((m) => m.allowedRoles.includes(user.role));
  const restricted = MODULES.filter((m) => !m.allowedRoles.includes(user.role));

  return (
    <div className="min-h-screen bg-background">
      {/* Topbar */}
      <header className="bg-card border-b sticky top-0 z-20" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <PawPrint size={16} className="text-white" />
            </div>
            <span className="text-foreground font-semibold tracking-wide">VetClínica Pro</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm text-foreground font-medium">{user.nombre}</span>
              <span className="text-xs text-muted-foreground">{user.email}</span>
            </div>
            <RoleBadge role={user.role} />
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-all text-sm"
            >
              <LogOut size={15} />
              <span className="hidden sm:inline">Cerrar sesión</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Welcome banner */}
        <div className="mb-8 p-6 rounded-2xl bg-primary text-primary-foreground">
          <div className="flex items-center gap-2 mb-2 opacity-80">
            {header.icon}
            <span className="text-sm font-medium">{header.greeting}</span>
          </div>
          <h2 className="text-2xl font-semibold" style={{ fontWeight: 600 }}>
            Hola, {user.nombre.split(" ")[0]} 👋
          </h2>
          <p className="mt-1 opacity-75 text-sm">{header.subtitle}</p>
        </div>

        {/* Accessible modules */}
        <div className="mb-10">
          <h3 className="text-foreground mb-4">Módulos disponibles</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {accessible.map((mod) => (
              <button
                key={mod.title}
                className="group text-left p-5 bg-card rounded-xl border transition-all hover:shadow-md hover:-translate-y-0.5 active:scale-[0.99]"
                style={{ borderColor: "var(--border)" }}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${mod.bgColor} ${mod.color}`}>
                  {mod.icon}
                </div>
                <p className="text-foreground font-medium text-sm">{mod.title}</p>
                <p className="text-muted-foreground text-xs mt-1">{mod.description}</p>
                <span className="inline-block mt-3 text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                  {mod.layer}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Restricted modules */}
        {restricted.length > 0 && (
          <div>
            <h3 className="text-muted-foreground mb-4">Módulos restringidos</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {restricted.map((mod) => (
                <div
                  key={mod.title}
                  className="relative text-left p-5 bg-card rounded-xl border opacity-50 select-none overflow-hidden"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="absolute top-3 right-3">
                    <Lock size={13} className="text-muted-foreground" />
                  </div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-muted text-muted-foreground`}>
                    {mod.icon}
                  </div>
                  <p className="text-foreground font-medium text-sm">{mod.title}</p>
                  <p className="text-muted-foreground text-xs mt-1">{mod.description}</p>
                  <span className="inline-block mt-3 text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                    {mod.layer}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
