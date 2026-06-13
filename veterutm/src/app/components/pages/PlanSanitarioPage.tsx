import { useState } from "react";
import { AlertTriangle, CheckCircle, Clock, Plus, X } from "lucide-react";

interface Vacuna {
  id: number;
  paciente: string;
  tipo: string;
  ultimaDosis: string;
  proximaDosis: string;
  estado: "Al día" | "Próxima" | "Vencida";
}

const hoy = new Date();
const addDays = (d: number) => {
  const date = new Date(hoy);
  date.setDate(date.getDate() + d);
  return date.toISOString().split("T")[0];
};

const VACUNAS: Vacuna[] = [
  { id: 1, paciente: "Luna", tipo: "Antirrábica", ultimaDosis: "2025-06-10", proximaDosis: addDays(3), estado: "Próxima" },
  { id: 2, paciente: "Luna", tipo: "Polivalente", ultimaDosis: "2026-01-15", proximaDosis: addDays(120), estado: "Al día" },
  { id: 3, paciente: "Max", tipo: "Antirrábica", ultimaDosis: "2025-03-20", proximaDosis: addDays(-15), estado: "Vencida" },
  { id: 4, paciente: "Max", tipo: "Bordetella", ultimaDosis: "2026-03-01", proximaDosis: addDays(80), estado: "Al día" },
  { id: 5, paciente: "Bella", tipo: "Triple Felina", ultimaDosis: "2025-12-10", proximaDosis: addDays(10), estado: "Próxima" },
  { id: 6, paciente: "Rocky", tipo: "Polivalente", ultimaDosis: "2026-05-01", proximaDosis: addDays(200), estado: "Al día" },
  { id: 7, paciente: "Mochi", tipo: "Antirrábica", ultimaDosis: "2025-01-05", proximaDosis: addDays(-30), estado: "Vencida" },
];

const ESTADO_CONFIG = {
  "Al día": { color: "text-green-700", bg: "bg-green-50 border-green-200", icon: <CheckCircle size={14} /> },
  "Próxima": { color: "text-yellow-700", bg: "bg-yellow-50 border-yellow-200", icon: <Clock size={14} /> },
  "Vencida": { color: "text-red-700", bg: "bg-red-50 border-red-200", icon: <AlertTriangle size={14} /> },
};

const EMPTY: Omit<Vacuna, "id" | "estado"> = { paciente: "", tipo: "", ultimaDosis: hoy.toISOString().split("T")[0], proximaDosis: addDays(365) };

export function PlanSanitarioPage() {
  const [vacunas, setVacunas] = useState(VACUNAS);
  const [filtro, setFiltro] = useState<"Todos" | Vacuna["estado"]>("Todos");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);

  const calcEstado = (proxima: string): Vacuna["estado"] => {
    const dias = Math.floor((new Date(proxima).getTime() - hoy.getTime()) / 86400000);
    if (dias < 0) return "Vencida";
    if (dias <= 15) return "Próxima";
    return "Al día";
  };

  const filtered = vacunas.filter((v) => filtro === "Todos" || v.estado === filtro);

  const save = () => {
    if (!form.paciente || !form.tipo) return;
    const estado = calcEstado(form.proximaDosis);
    setVacunas((p) => [...p, { ...form, id: Date.now(), estado }]);
    setModal(false);
    setForm(EMPTY);
  };

  const counts = {
    "Al día": vacunas.filter((v) => v.estado === "Al día").length,
    "Próxima": vacunas.filter((v) => v.estado === "Próxima").length,
    "Vencida": vacunas.filter((v) => v.estado === "Vencida").length,
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-foreground">Plan Sanitario</h2>
        <button onClick={() => setModal(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90">
          <Plus size={15} /> Registrar vacuna
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {(Object.entries(counts) as [Vacuna["estado"], number][]).map(([estado, n]) => {
          const c = ESTADO_CONFIG[estado];
          return (
            <button
              key={estado}
              onClick={() => setFiltro(filtro === estado ? "Todos" : estado)}
              className={`p-4 rounded-xl border flex items-center gap-3 transition-all ${filtro === estado ? c.bg : "bg-card hover:bg-accent"}`}
              style={filtro !== estado ? { borderColor: "var(--border)" } : undefined}
            >
              <span className={c.color}>{c.icon}</span>
              <div className="text-left">
                <p className={`text-xl font-semibold ${c.color}`}>{n}</p>
                <p className="text-muted-foreground text-xs">{estado}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="bg-card rounded-xl border overflow-hidden" style={{ borderColor: "var(--border)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50" style={{ borderColor: "var(--border)" }}>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">Paciente</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">Vacuna</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium hidden md:table-cell">Última dosis</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">Próxima dosis</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((v) => {
              const c = ESTADO_CONFIG[v.estado];
              return (
                <tr key={v.id} className="border-b last:border-0 hover:bg-accent/30" style={{ borderColor: "var(--border)" }}>
                  <td className="px-4 py-3 text-foreground font-medium">{v.paciente}</td>
                  <td className="px-4 py-3 text-foreground">{v.tipo}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{new Date(v.ultimaDosis).toLocaleDateString("es-ES")}</td>
                  <td className="px-4 py-3 text-foreground">{new Date(v.proximaDosis).toLocaleDateString("es-ES")}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs ${c.color} ${c.bg}`}>
                      {c.icon}{v.estado}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-card rounded-2xl border w-full max-w-sm p-6" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-foreground">Registrar Vacuna</h3>
              <button onClick={() => setModal(false)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              {[
                { label: "Paciente", key: "paciente" },
                { label: "Tipo de vacuna", key: "tipo" },
                { label: "Última dosis", key: "ultimaDosis", type: "date" },
                { label: "Próxima dosis", key: "proximaDosis", type: "date" },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="block text-sm text-foreground mb-1.5">{label}</label>
                  <input type={type || "text"} value={(form as any)[key]} onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setModal(false)} className="flex-1 py-2.5 rounded-lg border text-sm text-muted-foreground hover:bg-accent" style={{ borderColor: "var(--border)" }}>Cancelar</button>
              <button onClick={save} className="flex-1 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm hover:opacity-90">Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
