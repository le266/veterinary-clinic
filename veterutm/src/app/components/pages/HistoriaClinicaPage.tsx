import { useState } from "react";
import { ChevronDown, ChevronUp, Plus, X, Thermometer, Weight, Heart } from "lucide-react";

interface Consulta {
  id: number;
  fecha: string;
  paciente: string;
  veterinario: string;
  motivo: string;
  sintomas: string;
  diagnostico: string;
  tratamiento: string;
  peso: number;
  temperatura: number;
  frecuencia: number;
}

const HISTORIAS: Consulta[] = [
  {
    id: 1, fecha: "2026-06-10", paciente: "Luna", veterinario: "Dra. Sánchez",
    motivo: "Vómitos frecuentes y pérdida de apetito",
    sintomas: "Vómitos 3x/día, anorexia, letargia leve",
    diagnostico: "Gastroenteritis aguda",
    tratamiento: "Metronidazol 250mg c/12h por 5 días. Dieta blanda. Hidratación oral.",
    peso: 27.5, temperatura: 38.9, frecuencia: 90,
  },
  {
    id: 2, fecha: "2026-05-28", paciente: "Max", veterinario: "Dr. Méndez",
    motivo: "Control post-operatorio castración",
    sintomas: "Herida en cicatrización, sin signos de infección",
    diagnostico: "Post-operatorio sin complicaciones",
    tratamiento: "Continuar antibiótico 3 días más. Retirar puntos en 7 días.",
    peso: 31.8, temperatura: 38.2, frecuencia: 78,
  },
  {
    id: 3, fecha: "2026-05-15", paciente: "Rocky", veterinario: "Dra. Sánchez",
    motivo: "Renguera en pata trasera derecha",
    sintomas: "Claudicación grado 2/4, dolor a la palpación en cadera",
    diagnostico: "Displasia de cadera leve",
    tratamiento: "Meloxicam 1mg/kg c/24h. Restricción de ejercicio. Reevaluar en 30 días.",
    peso: 10.8, temperatura: 38.5, frecuencia: 95,
  },
];

const EMPTY: Omit<Consulta, "id"> = {
  fecha: new Date().toISOString().split("T")[0],
  paciente: "", veterinario: "Dra. Sánchez",
  motivo: "", sintomas: "", diagnostico: "", tratamiento: "",
  peso: 0, temperatura: 38.5, frecuencia: 80,
};

export function HistoriaClinicaPage() {
  const [historias, setHistorias] = useState(HISTORIAS);
  const [expandido, setExpandido] = useState<number | null>(1);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);

  const toggle = (id: number) => setExpandido((p) => (p === id ? null : id));

  const save = () => {
    if (!form.paciente || !form.diagnostico) return;
    setHistorias((p) => [{ ...form, id: Date.now() }, ...p]);
    setModal(false);
    setForm(EMPTY);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-foreground">Historia Clínica</h2>
        <button onClick={() => setModal(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90 transition-opacity">
          <Plus size={15} /> Nueva consulta
        </button>
      </div>

      <div className="space-y-3">
        {historias.map((h) => (
          <div key={h.id} className="bg-card rounded-xl border overflow-hidden" style={{ borderColor: "var(--border)" }}>
            <button
              onClick={() => toggle(h.id)}
              className="w-full flex items-center justify-between px-5 py-4 hover:bg-accent/50 transition-colors text-left"
            >
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-primary font-semibold text-sm">{new Date(h.fecha).toLocaleDateString("es-ES", { day: "numeric", month: "short" })}</p>
                  <p className="text-muted-foreground text-xs">{new Date(h.fecha).getFullYear()}</p>
                </div>
                <div>
                  <p className="text-foreground font-medium">{h.paciente}</p>
                  <p className="text-muted-foreground text-xs">{h.motivo}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-muted-foreground text-xs">{h.veterinario}</span>
                {expandido === h.id ? <ChevronUp size={16} className="text-muted-foreground" /> : <ChevronDown size={16} className="text-muted-foreground" />}
              </div>
            </button>

            {expandido === h.id && (
              <div className="px-5 pb-5 border-t" style={{ borderColor: "var(--border)" }}>
                {/* Vitales */}
                <div className="grid grid-cols-3 gap-3 mt-4 mb-5">
                  {[
                    { icon: <Weight size={14} />, label: "Peso", value: `${h.peso} kg`, color: "text-blue-600" },
                    { icon: <Thermometer size={14} />, label: "Temperatura", value: `${h.temperatura}°C`, color: "text-orange-600" },
                    { icon: <Heart size={14} />, label: "Frec. Cardíaca", value: `${h.frecuencia} bpm`, color: "text-red-600" },
                  ].map((v) => (
                    <div key={v.label} className="bg-muted rounded-lg p-3 text-center">
                      <div className={`flex items-center justify-center mb-1 ${v.color}`}>{v.icon}</div>
                      <p className="text-foreground font-semibold text-sm">{v.value}</p>
                      <p className="text-muted-foreground text-xs">{v.label}</p>
                    </div>
                  ))}
                </div>

                {[
                  { label: "Síntomas", value: h.sintomas },
                  { label: "Diagnóstico", value: h.diagnostico },
                  { label: "Tratamiento", value: h.tratamiento },
                ].map(({ label, value }) => (
                  <div key={label} className="mb-4">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">{label}</p>
                    <p className="text-foreground text-sm leading-relaxed">{value}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-card rounded-2xl border w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-foreground">Nueva Consulta</h3>
              <button onClick={() => setModal(false)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              {[
                { label: "Paciente", key: "paciente" },
                { label: "Veterinario", key: "veterinario" },
                { label: "Motivo de consulta", key: "motivo" },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label className="block text-sm text-foreground mb-1.5">{label}</label>
                  <input value={(form as any)[key]} onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
                </div>
              ))}
              <div className="grid grid-cols-3 gap-3">
                {[{ label: "Peso (kg)", key: "peso" }, { label: "Temperatura (°C)", key: "temperatura" }, { label: "Frec. Cardíaca", key: "frecuencia" }].map(({ label, key }) => (
                  <div key={key}>
                    <label className="block text-sm text-foreground mb-1.5">{label}</label>
                    <input type="number" step="0.1" value={(form as any)[key]} onChange={(e) => setForm((p) => ({ ...p, [key]: +e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
                  </div>
                ))}
              </div>
              {[{ label: "Síntomas", key: "sintomas" }, { label: "Diagnóstico", key: "diagnostico" }, { label: "Tratamiento", key: "tratamiento" }].map(({ label, key }) => (
                <div key={key}>
                  <label className="block text-sm text-foreground mb-1.5">{label}</label>
                  <textarea rows={2} value={(form as any)[key]} onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary resize-none" style={{ borderColor: "var(--border)" }} />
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
