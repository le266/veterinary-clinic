import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, X, Clock } from "lucide-react";

interface Cita {
  id: number;
  hora: string;
  paciente: string;
  tutor: string;
  tipo: "Consulta" | "Baño" | "Cirugía" | "Peluquería" | "Control";
  veterinario: string;
  estado: "Programada" | "En espera" | "Atendida" | "Cancelada";
}

const CITAS: Cita[] = [
  { id: 1, hora: "08:00", paciente: "Luna", tutor: "María González", tipo: "Consulta", veterinario: "Dra. Sánchez", estado: "Atendida" },
  { id: 2, hora: "09:00", paciente: "Max", tutor: "José Ramírez", tipo: "Control", veterinario: "Dra. Sánchez", estado: "Atendida" },
  { id: 3, hora: "10:00", paciente: "Rocky", tutor: "Carlos Pérez", tipo: "Cirugía", veterinario: "Dr. Méndez", estado: "En espera" },
  { id: 4, hora: "11:00", paciente: "Bella", tutor: "Ana Martínez", tipo: "Baño", veterinario: "—", estado: "Programada" },
  { id: 5, hora: "12:00", paciente: "Mochi", tutor: "María González", tipo: "Peluquería", veterinario: "—", estado: "Programada" },
  { id: 6, hora: "15:00", paciente: "Lola", tutor: "Laura Soto", tipo: "Consulta", veterinario: "Dra. Sánchez", estado: "Programada" },
  { id: 7, hora: "16:00", paciente: "Coco", tutor: "Ana Martínez", tipo: "Control", veterinario: "Dr. Méndez", estado: "Programada" },
];

const TIPO_COLOR: Record<string, string> = {
  Consulta: "bg-blue-100 text-blue-700",
  Baño: "bg-cyan-100 text-cyan-700",
  Cirugía: "bg-red-100 text-red-700",
  Peluquería: "bg-pink-100 text-pink-700",
  Control: "bg-green-100 text-green-700",
};

const ESTADO_COLOR: Record<string, string> = {
  Programada: "bg-yellow-100 text-yellow-700",
  "En espera": "bg-orange-100 text-orange-700",
  Atendida: "bg-green-100 text-green-700",
  Cancelada: "bg-red-100 text-red-700",
};

const HORAS = ["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00"];
const EMPTY = { hora: "08:00", paciente: "", tutor: "", tipo: "Consulta" as const, veterinario: "", estado: "Programada" as const };

export function AgendaPage() {
  const [citas, setCitas] = useState(CITAS);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [dayOffset, setDayOffset] = useState(0);

  const today = new Date();
  today.setDate(today.getDate() + dayOffset);
  const dayLabel = today.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });

  const save = () => {
    if (!form.paciente) return;
    setCitas((p) => [...p, { ...form, id: Date.now() }]);
    setModal(false);
    setForm(EMPTY);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-foreground">Agenda</h2>
        <button
          onClick={() => setModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90 transition-opacity"
        >
          <Plus size={15} /> Nueva cita
        </button>
      </div>

      {/* Day navigator */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => setDayOffset((d) => d - 1)} className="w-8 h-8 rounded-lg border flex items-center justify-center hover:bg-accent transition-colors" style={{ borderColor: "var(--border)" }}>
          <ChevronLeft size={16} />
        </button>
        <div className="flex-1 text-center">
          <p className="text-foreground font-medium capitalize">{dayLabel}</p>
          {dayOffset === 0 && <p className="text-primary text-xs">Hoy</p>}
        </div>
        <button onClick={() => setDayOffset((d) => d + 1)} className="w-8 h-8 rounded-lg border flex items-center justify-center hover:bg-accent transition-colors" style={{ borderColor: "var(--border)" }}>
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { label: "Total", value: citas.length, color: "text-foreground" },
          { label: "En espera", value: citas.filter((c) => c.estado === "En espera").length, color: "text-orange-600" },
          { label: "Atendidas", value: citas.filter((c) => c.estado === "Atendida").length, color: "text-green-600" },
          { label: "Pendientes", value: citas.filter((c) => c.estado === "Programada").length, color: "text-blue-600" },
        ].map((s) => (
          <div key={s.label} className="bg-card rounded-xl border p-3 text-center" style={{ borderColor: "var(--border)" }}>
            <p className={`text-xl font-semibold ${s.color}`}>{s.value}</p>
            <p className="text-muted-foreground text-xs">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="bg-card rounded-xl border overflow-hidden" style={{ borderColor: "var(--border)" }}>
        {HORAS.map((hora) => {
          const citasHora = citas.filter((c) => c.hora === hora);
          return (
            <div key={hora} className="flex border-b last:border-0" style={{ borderColor: "var(--border)" }}>
              <div className="w-16 shrink-0 flex items-start justify-center pt-3 text-muted-foreground text-xs border-r" style={{ borderColor: "var(--border)" }}>
                <span className="flex items-center gap-1"><Clock size={10} />{hora}</span>
              </div>
              <div className="flex-1 p-2 min-h-[52px]">
                {citasHora.length === 0 ? (
                  <div className="h-full" />
                ) : (
                  <div className="space-y-1.5">
                    {citasHora.map((c) => (
                      <div key={c.id} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-secondary border" style={{ borderColor: "var(--border)" }}>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-foreground text-sm font-medium">{c.paciente}</span>
                            <span className={`px-1.5 py-0.5 rounded-full text-xs ${TIPO_COLOR[c.tipo]}`}>{c.tipo}</span>
                          </div>
                          <p className="text-muted-foreground text-xs">{c.tutor} · {c.veterinario}</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${ESTADO_COLOR[c.estado]}`}>{c.estado}</span>
                      </div>
                    ))}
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
              <h3 className="text-foreground">Nueva Cita</h3>
              <button onClick={() => setModal(false)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              {[{ label: "Paciente", key: "paciente" }, { label: "Tutor", key: "tutor" }, { label: "Veterinario", key: "veterinario" }].map(({ label, key }) => (
                <div key={key}>
                  <label className="block text-sm text-foreground mb-1.5">{label}</label>
                  <input
                    value={(form as any)[key]}
                    onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary"
                    style={{ borderColor: "var(--border)" }}
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm text-foreground mb-1.5">Hora</label>
                <select value={form.hora} onChange={(e) => setForm((p) => ({ ...p, hora: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none" style={{ borderColor: "var(--border)" }}>
                  {HORAS.map((h) => <option key={h}>{h}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-foreground mb-1.5">Tipo</label>
                <select value={form.tipo} onChange={(e) => setForm((p) => ({ ...p, tipo: e.target.value as any }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none" style={{ borderColor: "var(--border)" }}>
                  {["Consulta", "Baño", "Cirugía", "Peluquería", "Control"].map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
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
