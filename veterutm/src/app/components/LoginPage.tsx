import { useState } from "react";
import { Eye, EyeOff, PawPrint, ShieldCheck, Stethoscope, ClipboardList, AlertCircle } from "lucide-react";

export type UserRole = "admin" | "veterinario" | "recepcionista";

export interface AuthUser {
  nombre: string;
  role: UserRole;
  email: string;
}

interface LoginPageProps {
  onLogin: (user: AuthUser) => void;
}

const DEMO_USERS: Record<string, { password: string; user: AuthUser }> = {
  "admin@vetclinica.com": {
    password: "admin123",
    user: { nombre: "Dr. Carlos Méndez", role: "admin", email: "admin@vetclinica.com" },
  },
  "vet@vetclinica.com": {
    password: "vet123",
    user: { nombre: "Dra. Laura Sánchez", role: "veterinario", email: "vet@vetclinica.com" },
  },
  "recep@vetclinica.com": {
    password: "recep123",
    user: { nombre: "Ana Torres", role: "recepcionista", email: "recep@vetclinica.com" },
  },
};

const ROLE_INFO: Record<UserRole, { label: string; color: string; bg: string; icon: React.ReactNode; permisos: string[] }> = {
  admin: {
    label: "Administrador",
    color: "text-purple-700",
    bg: "bg-purple-50 border-purple-200",
    icon: <ShieldCheck size={16} />,
    permisos: ["Finanzas y reportes", "Configuración del sistema", "Todos los módulos"],
  },
  veterinario: {
    label: "Veterinario",
    color: "text-teal-700",
    bg: "bg-teal-50 border-teal-200",
    icon: <Stethoscope size={16} />,
    permisos: ["Agenda y citas", "Historial médico completo", "Recetas y exámenes"],
  },
  recepcionista: {
    label: "Recepcionista",
    color: "text-amber-700",
    bg: "bg-amber-50 border-amber-200",
    icon: <ClipboardList size={16} />,
    permisos: ["Agenda y citas", "Registro de clientes", "Cobros básicos"],
  },
};

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      const match = DEMO_USERS[email.toLowerCase()];
      if (match && match.password === password) {
        onLogin(match.user);
      } else {
        setError("Correo o contraseña incorrectos. Verifique sus credenciales.");
      }
      setLoading(false);
    }, 800);
  };

  const fillDemo = (emailVal: string, passVal: string) => {
    setEmail(emailVal);
    setPassword(passVal);
    setError("");
  };

  return (
    <div className="min-h-screen flex" style={{ background: "linear-gradient(135deg, #1e6b4a 0%, #145235 50%, #0d3d28 100%)" }}>
      {/* Left panel — branding */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <PawPrint size={22} className="text-white" />
          </div>
          <div>
            <p className="text-white/60 text-xs tracking-widest uppercase">Sistema de Gestión</p>
            <p className="text-white font-semibold tracking-wide">VetClínica Pro</p>
          </div>
        </div>

        <div>
          <h1 className="text-5xl leading-tight mb-6" style={{ fontWeight: 300, letterSpacing: "-0.02em" }}>
            Cuidado animal<br />
            <span className="font-semibold">organizado</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-sm">
            Gestiona tu clínica veterinaria de forma eficiente: desde la recepción hasta el quirófano, todo en un solo lugar.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-4">
            {(Object.entries(ROLE_INFO) as [UserRole, typeof ROLE_INFO[UserRole]][]).map(([, info]) => (
              <div key={info.label} className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <div className="text-white/70 mb-2">{info.icon}</div>
                <p className="text-white text-sm font-medium">{info.label}</p>
                <p className="text-white/50 text-xs mt-1">{info.permisos[0]}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-white/30 text-xs">© 2026 VetClínica Pro — Todos los derechos reservados</p>
      </div>

      {/* Right panel — login form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
              <PawPrint size={18} className="text-white" />
            </div>
            <p className="text-foreground font-semibold">VetClínica Pro</p>
          </div>

          <div className="mb-8">
            <h2 className="text-foreground">Bienvenido de vuelta</h2>
            <p className="text-muted-foreground mt-1 text-sm">Ingrese sus credenciales para acceder al sistema</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm text-foreground mb-1.5">
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                placeholder="usuario@vetclinica.com"
                required
                className="w-full px-4 py-3 rounded-lg border bg-input-background text-foreground placeholder-muted-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                style={{ borderColor: "var(--border)" }}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm text-foreground mb-1.5">
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(""); }}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-3 pr-12 rounded-lg border bg-input-background text-foreground placeholder-muted-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                  style={{ borderColor: "var(--border)" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-medium transition-all hover:opacity-90 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Verificando...
                </span>
              ) : "Iniciar sesión"}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-8 p-4 rounded-xl bg-secondary border" style={{ borderColor: "var(--border)" }}>
            <p className="text-xs text-muted-foreground mb-3 font-medium uppercase tracking-wide">Cuentas de demostración</p>
            <div className="space-y-2">
              {(Object.entries(DEMO_USERS) as [string, typeof DEMO_USERS[string]][]).map(([emailKey, data]) => {
                const info = ROLE_INFO[data.user.role];
                return (
                  <button
                    key={emailKey}
                    type="button"
                    onClick={() => fillDemo(emailKey, data.password)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg border text-sm transition-all hover:shadow-sm ${info.bg}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={info.color}>{info.icon}</span>
                      <span className={`font-medium ${info.color}`}>{info.label}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{emailKey}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
