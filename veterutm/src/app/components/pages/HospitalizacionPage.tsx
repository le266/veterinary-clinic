import { useState } from "react";
import { BedDouble, Plus, X, Clock, AlertCircle } from "lucide-react";

interface Internado {
  id: number;
  jaula: string;
  paciente: string;
  tutor: string;
  motivo: string;
  fechaIngreso: string;
  estado: "Estable" | "Crítico" | "En recuperación";
  ultimaEvo: string;
  evolucion: string[];
}

const INTERNADOS: Internado[] = [
  {
    id: 1, jaula: "A-1", paciente: "Rocky", tutor: "Carlos Pérez",
    motivo: "Post-operatorio castración",
    fechaIngreso: "2026-06-12", estado: "En recuperación",
    ultimaEvo: "14:30",
    evolucion: ["09:00 — Estable, comió bien, herida limpia.", "14:30 — Activo, sin signos de dolor. Temp 38.3°C."],
  },
  {
    id: 2, jaula: "B-3", paciente: "Luna", tutor: "María González",
    motivo: "Gastroenteritis severa",
    fechaIngreso: "2026-06-13", estado: "Estable",
    ultimaEvo: "13:00",
    evolucion: ["10:00 — Ingreso con deshidratación moderada. Suero IV.", "13:00 — Mejoría, hidratación recuperada."],
  },
  {
    id: 3, jaula: "C-2", paciente: "Max", tutor: "José Ramírez",
    motivo: "Trauma por accidente",
    fechaIngreso: "2026-06-11", estado: "Crítico",
    ultimaEvo: "15:00",
    evolucion: ["08:00 — Ingreso urgente. Fractura costilla 4a. Monitoreo continuo.", "12:00 — Sin cambios. Analgesia mantenida.", "15:00 — Temperatura estable 38.0°C."],
  },
];

const ESTADO_CONFIG = {
  "Estable": { color: "text-green-700", bg: "bg-green-100 border-green-200", dot: "bg-green-500" },
  "En recuperación": { color: "text-blue-700", bg: "bg-blue-100 border-blue-200", dot: "bg-blue-500" },
  "Crítico": { color: "text-red-700", bg: "bg-red-100 border-red-200", dot: "bg-red-500 animate-pulse" },
};

export function HospitalizacionPage() {
  const [internados, setInternados] = useState(INTERNADOS);
  const [modal, setModal] = useState(false);
  const [addEvo, setAddEvo] = useState<number | null>(null);
  const [evoText, setEvoText] = useState("");
  const [newForm, setNewForm] = useState({ jaula: "", paciente: "", tutor: "", motivo: "", estado: "Estable" as Internado["estado"] });

  const agregarEvo = (id: number) => {
    if (!evoText) return;
    const hora = new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
    setInternados((p) => p.map((i) => i.id !== id ? i : { ...i, evolucion: [...i.evolucion, `${hora} — ${evoText}`], ultimaEvo: hora }));
    setEvoText("");
    setAddEvo(null);
  };

  const save = () => {
    if (!newForm.paciente) return;
    setInternados((p) => [...p, {
      ...newForm, id: Date.now(),
      fechaIngreso: new Date().toISOString().split("T")[0],
      ultimaEvo: "—", evolucion: [],
    }]);
    setModal(false);
    setNewForm({ jaula: "", paciente: "", tutor: "", motivo: "", estado: "Estable" });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-foreground">Hospitalización</h2>
          <p className="text-muted-foreground text-sm mt-0.5">{internados.length} pacientes internados</p>
        </div>
        <button onClick={() => setModal(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90">
          <Plus size={15} /> Ingresar paciente
        </button>
      </div>

      <div className="space-y-4">
        {internados.map((p) => {
          const c = ESTADO_CONFIG[p.estado];
          return (
            <div key={p.id} className="bg-card rounded-xl border overflow-hidden" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center justify-between px-5 py-4">
                <div className="flex items-center gap-4">
                  <div className="text-center bg-muted rounded-lg px-3 py-2 shrink-0">
                    <BedDouble size={16} className="text-primary mx-auto mb-0.5" />
                    <p className="text-foreground font-semibold text-sm">{p.jaula}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-foreground font-medium">{p.paciente}</p>
                      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-xs ${c.color} ${c.bg}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
                        {p.estado}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-xs">{p.tutor} · {p.motivo}</p>
                    <p className="text-muted-foreground text-xs mt-0.5 flex items-center gap-1">
                      <Clock size={10} /> Ingreso: {new Date(p.fechaIngreso).toLocaleDateString("es-ES")} · Última evo: {p.ultimaEvo}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setAddEvo(addEvo === p.id ? null : p.id)}
                  className="text-sm text-primary hover:underline"
                >
                  + Evolución
                </button>
              </div>

              {/* Evoluciones */}
              <div className="border-t px-5 py-3 bg-muted/30" style={{ borderColor: "var(--border)" }}>
                <div className="space-y-1.5 mb-2">
                  {p.evolucion.slice(-3).map((e, i) => (
                    <p key={i} className="text-muted-foreground text-xs">{e}</p>
                  ))}
                  {p.evolucion.length === 0 && <p className="text-muted-foreground text-xs italic">Sin evoluciones registradas</p>}
                </div>
                {addEvo === p.id && (
                  <div className="flex gap-2 mt-3">
                    <input
                      value={evoText}
                      onChange={(e) => setEvoText(e.target.value)}
                      placeholder="Registrar evolución..."
                      className="flex-1 px-3 py-2 rounded-lg border bg-card text-sm outline-none focus:border-primary"
                      style={{ borderColor: "var(--border)" }}
                    />
                    <button onClick={() => agregarEvo(p.id)} className="px-3 py-2 rounded-lg bg-primary text-primary-foreground text-sm hover:opacity-90">Guardar</button>
                    <button onClick={() => setAddEvo(null)} className="px-3 py-2 rounded-lg border text-muted-foreground text-sm hover:bg-accent" style={{ borderColor: "var(--border)" }}>✕</button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-card rounded-2xl border w-full max-w-sm p-6" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-foreground">Ingresar Paciente</h3>
              <button onClick={() => setModal(false)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              {[{ label: "Jaula", key: "jaula" }, { label: "Paciente", key: "paciente" }, { label: "Tutor", key: "tutor" }, { label: "Motivo de ingreso", key: "motivo" }].map(({ label, key }) => (
                <div key={key}>
                  <label className="block text-sm text-foreground mb-1.5">{label}</label>
                  <input value={(newForm as any)[key]} onChange={(e) => setNewForm((p) => ({ ...p, [key]: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
                </div>
              ))}
              <div>
                <label className="block text-sm text-foreground mb-1.5">Estado inicial</label>
                <select value={newForm.estado} onChange={(e) => setNewForm((p) => ({ ...p, estado: e.target.value as any }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none" style={{ borderColor: "var(--border)" }}>
                  {["Estable", "En recuperación", "Crítico"].map((e) => <option key={e}>{e}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setModal(false)} className="flex-1 py-2.5 rounded-lg border text-sm text-muted-foreground hover:bg-accent" style={{ borderColor: "var(--border)" }}>Cancelar</button>
              <button onClick={save} className="flex-1 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm hover:opacity-90">Ingresar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
