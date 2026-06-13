import { useState } from "react";
import { FlaskConical, Upload, X, FileText, Image, Plus } from "lucide-react";

interface Resultado {
  id: number;
  fecha: string;
  paciente: string;
  tipo: "Sangre" | "Radiografía" | "Ecografía" | "Orina" | "Otro";
  descripcion: string;
  archivo: string;
  observaciones: string;
}

const RESULTADOS: Resultado[] = [
  { id: 1, fecha: "2026-06-08", paciente: "Luna", tipo: "Sangre", descripcion: "Hemograma completo", archivo: "hemograma_luna_jun26.pdf", observaciones: "Leucocitosis leve. Resto dentro de parámetros normales." },
  { id: 2, fecha: "2026-05-30", paciente: "Rocky", tipo: "Radiografía", descripcion: "Cadera bilateral", archivo: "rx_cadera_rocky.jpg", observaciones: "Signos de displasia grado leve en cadera derecha." },
  { id: 3, fecha: "2026-05-20", paciente: "Max", tipo: "Ecografía", descripcion: "Abdominal", archivo: "eco_abdominal_max.pdf", observaciones: "Sin alteraciones ecográficas evidentes." },
  { id: 4, fecha: "2026-04-15", paciente: "Bella", tipo: "Orina", descripcion: "Urianálisis", archivo: "orina_bella_abr26.pdf", observaciones: "pH 7.0. Sin cristales ni bacterias." },
];

const TIPO_CONFIG: Record<Resultado["tipo"], { color: string; bg: string; icon: React.ReactNode }> = {
  Sangre: { color: "text-red-600", bg: "bg-red-50", icon: <FlaskConical size={16} /> },
  Radiografía: { color: "text-blue-600", bg: "bg-blue-50", icon: <Image size={16} /> },
  Ecografía: { color: "text-purple-600", bg: "bg-purple-50", icon: <Image size={16} /> },
  Orina: { color: "text-yellow-600", bg: "bg-yellow-50", icon: <FlaskConical size={16} /> },
  Otro: { color: "text-gray-600", bg: "bg-gray-50", icon: <FileText size={16} /> },
};

const EMPTY: Omit<Resultado, "id"> = {
  fecha: new Date().toISOString().split("T")[0],
  paciente: "", tipo: "Sangre", descripcion: "", archivo: "archivo_nuevo.pdf", observaciones: "",
};

export function ResultadosPage() {
  const [resultados, setResultados] = useState(RESULTADOS);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);

  const save = () => {
    if (!form.paciente || !form.descripcion) return;
    setResultados((p) => [{ ...form, id: Date.now() }, ...p]);
    setModal(false);
    setForm(EMPTY);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-foreground">Resultados y Exámenes</h2>
        <button onClick={() => setModal(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90">
          <Upload size={15} /> Subir resultado
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resultados.map((r) => {
          const c = TIPO_CONFIG[r.tipo];
          return (
            <div key={r.id} className="bg-card rounded-xl border p-5" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-start gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.bg} ${c.color} shrink-0`}>
                  {c.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-foreground font-medium truncate">{r.paciente}</p>
                    <span className={`px-2 py-0.5 rounded-full text-xs shrink-0 ${c.bg} ${c.color}`}>{r.tipo}</span>
                  </div>
                  <p className="text-muted-foreground text-sm">{r.descripcion}</p>
                  <p className="text-muted-foreground text-xs mt-0.5">{new Date(r.fecha).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}</p>
                </div>
              </div>
              <p className="text-foreground text-sm leading-relaxed">{r.observaciones}</p>
              <div className="mt-4 flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
                <FileText size={13} className="text-muted-foreground" />
                <span className="text-muted-foreground text-xs truncate">{r.archivo}</span>
                <button className="ml-auto text-primary text-xs hover:underline shrink-0">Ver</button>
              </div>
            </div>
          );
        })}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-card rounded-2xl border w-full max-w-md p-6" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-foreground">Subir Resultado</h3>
              <button onClick={() => setModal(false)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              {[{ label: "Paciente", key: "paciente" }, { label: "Descripción", key: "descripcion" }, { label: "Observaciones", key: "observaciones" }].map(({ label, key }) => (
                <div key={key}>
                  <label className="block text-sm text-foreground mb-1.5">{label}</label>
                  <input value={(form as any)[key]} onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
                </div>
              ))}
              <div>
                <label className="block text-sm text-foreground mb-1.5">Tipo</label>
                <select value={form.tipo} onChange={(e) => setForm((p) => ({ ...p, tipo: e.target.value as any }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none" style={{ borderColor: "var(--border)" }}>
                  {["Sangre", "Radiografía", "Ecografía", "Orina", "Otro"].map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="border-2 border-dashed rounded-xl p-6 text-center cursor-pointer hover:bg-muted transition-colors" style={{ borderColor: "var(--border)" }}>
                <Upload size={20} className="text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground text-sm">Haz clic para subir el archivo</p>
                <p className="text-muted-foreground text-xs mt-1">PDF, JPG, PNG hasta 10MB</p>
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
