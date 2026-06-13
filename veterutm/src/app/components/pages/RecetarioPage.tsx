import { useState } from "react";
import { Plus, X, Printer, Pill } from "lucide-react";

interface Receta {
  id: number;
  fecha: string;
  paciente: string;
  tutor: string;
  veterinario: string;
  medicamentos: { nombre: string; dosis: string; frecuencia: string; duracion: string }[];
  observaciones: string;
}

const RECETAS: Receta[] = [
  {
    id: 1, fecha: "2026-06-10", paciente: "Luna", tutor: "María González", veterinario: "Dra. Laura Sánchez",
    medicamentos: [
      { nombre: "Metronidazol 250mg", dosis: "1 comprimido", frecuencia: "Cada 12 horas", duracion: "5 días" },
      { nombre: "Omeprazol 20mg", dosis: "½ comprimido", frecuencia: "En ayunas", duracion: "7 días" },
    ],
    observaciones: "Dieta blanda los primeros 3 días. Abundante agua.",
  },
  {
    id: 2, fecha: "2026-05-28", paciente: "Max", tutor: "José Ramírez", veterinario: "Dr. Carlos Méndez",
    medicamentos: [
      { nombre: "Amoxicilina 500mg", dosis: "1 comprimido", frecuencia: "Cada 8 horas", duracion: "7 días" },
    ],
    observaciones: "Retirar puntos en 7 días.",
  },
];

const EMPTY_MED = { nombre: "", dosis: "", frecuencia: "Cada 12 horas", duracion: "7 días" };
const EMPTY: Omit<Receta, "id"> = {
  fecha: new Date().toISOString().split("T")[0],
  paciente: "", tutor: "", veterinario: "Dra. Laura Sánchez",
  medicamentos: [{ ...EMPTY_MED }],
  observaciones: "",
};

export function RecetarioPage() {
  const [recetas, setRecetas] = useState(RECETAS);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [vista, setVista] = useState<number | null>(null);

  const addMed = () => setForm((p) => ({ ...p, medicamentos: [...p.medicamentos, { ...EMPTY_MED }] }));
  const removeMed = (i: number) => setForm((p) => ({ ...p, medicamentos: p.medicamentos.filter((_, idx) => idx !== i) }));
  const updateMed = (i: number, key: string, val: string) =>
    setForm((p) => ({ ...p, medicamentos: p.medicamentos.map((m, idx) => idx === i ? { ...m, [key]: val } : m) }));

  const save = () => {
    if (!form.paciente) return;
    setRecetas((p) => [{ ...form, id: Date.now() }, ...p]);
    setModal(false);
    setForm(EMPTY);
  };

  const vistaReceta = recetas.find((r) => r.id === vista);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-foreground">Recetario</h2>
        <button onClick={() => setModal(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90">
          <Plus size={15} /> Nueva receta
        </button>
      </div>

      <div className="space-y-3">
        {recetas.map((r) => (
          <div key={r.id} className="bg-card rounded-xl border p-5" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Pill size={15} className="text-primary" />
                  <p className="text-foreground font-medium">{r.paciente}</p>
                  <span className="text-muted-foreground text-xs">· {r.tutor}</span>
                </div>
                <p className="text-muted-foreground text-xs">{new Date(r.fecha).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })} · {r.veterinario}</p>
              </div>
              <button
                onClick={() => setVista(r.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm text-muted-foreground hover:bg-accent transition-colors"
                style={{ borderColor: "var(--border)" }}
              >
                <Printer size={13} /> Ver
              </button>
            </div>
            <div className="mt-4 space-y-2">
              {r.medicamentos.map((m, i) => (
                <div key={i} className="flex items-center gap-3 bg-secondary px-3 py-2.5 rounded-lg">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold shrink-0">{i + 1}</div>
                  <div className="flex-1">
                    <p className="text-foreground text-sm font-medium">{m.nombre}</p>
                    <p className="text-muted-foreground text-xs">{m.dosis} · {m.frecuencia} · {m.duracion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Preview modal */}
      {vistaReceta && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-card rounded-2xl border w-full max-w-md p-6" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-foreground">Receta Médica</h3>
              <button onClick={() => setVista(null)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
            </div>
            <div className="border rounded-xl p-5" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center gap-2 mb-4 pb-4 border-b" style={{ borderColor: "var(--border)" }}>
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Pill size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-foreground font-semibold">VetClínica Pro</p>
                  <p className="text-muted-foreground text-xs">{vistaReceta.veterinario}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                <div><p className="text-muted-foreground text-xs">Paciente</p><p className="text-foreground font-medium">{vistaReceta.paciente}</p></div>
                <div><p className="text-muted-foreground text-xs">Tutor</p><p className="text-foreground">{vistaReceta.tutor}</p></div>
                <div><p className="text-muted-foreground text-xs">Fecha</p><p className="text-foreground">{new Date(vistaReceta.fecha).toLocaleDateString("es-ES")}</p></div>
              </div>
              <div className="space-y-2 mb-4">
                {vistaReceta.medicamentos.map((m, i) => (
                  <div key={i} className="bg-muted rounded-lg p-3">
                    <p className="text-foreground text-sm font-medium">{i + 1}. {m.nombre}</p>
                    <p className="text-muted-foreground text-xs mt-0.5">{m.dosis} — {m.frecuencia} — {m.duracion}</p>
                  </div>
                ))}
              </div>
              {vistaReceta.observaciones && (
                <div className="border-t pt-3" style={{ borderColor: "var(--border)" }}>
                  <p className="text-xs text-muted-foreground mb-1">Observaciones</p>
                  <p className="text-foreground text-sm">{vistaReceta.observaciones}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* New recipe modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-card rounded-2xl border w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-foreground">Nueva Receta</h3>
              <button onClick={() => setModal(false)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[{ label: "Paciente", key: "paciente" }, { label: "Tutor", key: "tutor" }].map(({ label, key }) => (
                  <div key={key}>
                    <label className="block text-sm text-foreground mb-1.5">{label}</label>
                    <input value={(form as any)[key]} onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm text-foreground">Medicamentos</label>
                  <button onClick={addMed} className="text-xs text-primary flex items-center gap-1"><Plus size={12} /> Agregar</button>
                </div>
                <div className="space-y-3">
                  {form.medicamentos.map((m, i) => (
                    <div key={i} className="bg-muted rounded-lg p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Medicamento {i + 1}</span>
                        {i > 0 && <button onClick={() => removeMed(i)} className="text-muted-foreground hover:text-red-600"><X size={12} /></button>}
                      </div>
                      {[{ placeholder: "Nombre del medicamento", key: "nombre" }, { placeholder: "Dosis", key: "dosis" }, { placeholder: "Frecuencia", key: "frecuencia" }, { placeholder: "Duración", key: "duracion" }].map(({ placeholder, key }) => (
                        <input key={key} placeholder={placeholder} value={(m as any)[key]} onChange={(e) => updateMed(i, key, e.target.value)} className="w-full px-3 py-2 rounded-lg border bg-card text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm text-foreground mb-1.5">Observaciones</label>
                <textarea rows={2} value={form.observaciones} onChange={(e) => setForm((p) => ({ ...p, observaciones: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary resize-none" style={{ borderColor: "var(--border)" }} />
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
