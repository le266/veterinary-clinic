import { useState } from "react";
import { Search, Plus, PawPrint, X } from "lucide-react";

interface Paciente {
  id: number;
  nombre: string;
  especie: string;
  raza: string;
  sexo: string;
  fechaNac: string;
  color: string;
  peso: number;
  tutor: string;
}

const PACIENTES: Paciente[] = [
  { id: 1, nombre: "Luna", especie: "Canino", raza: "Golden Retriever", sexo: "Hembra", fechaNac: "2020-03-15", color: "Dorado", peso: 28, tutor: "María González" },
  { id: 2, nombre: "Max", especie: "Canino", raza: "Labrador", sexo: "Macho", fechaNac: "2019-07-22", color: "Negro", peso: 32, tutor: "José Ramírez" },
  { id: 3, nombre: "Bella", especie: "Felino", raza: "Persa", sexo: "Hembra", fechaNac: "2021-01-10", color: "Blanco", peso: 4.5, tutor: "Ana Martínez" },
  { id: 4, nombre: "Rocky", especie: "Canino", raza: "Bulldog Francés", sexo: "Macho", fechaNac: "2022-05-30", color: "Atigrado", peso: 11, tutor: "Carlos Pérez" },
  { id: 5, nombre: "Mochi", especie: "Canino", raza: "Shih Tzu", sexo: "Macho", fechaNac: "2021-09-14", color: "Blanco y marrón", peso: 6, tutor: "María González" },
  { id: 6, nombre: "Lola", especie: "Felino", raza: "Siamés", sexo: "Hembra", fechaNac: "2020-11-20", color: "Crema", peso: 3.8, tutor: "Laura Soto" },
  { id: 7, nombre: "Coco", especie: "Ave", raza: "Loro Amazona", sexo: "Macho", fechaNac: "2018-04-05", color: "Verde", peso: 0.4, tutor: "Ana Martínez" },
];

const ESPECIES = ["Canino", "Felino", "Ave", "Reptil", "Otro"];
const EMPTY: Omit<Paciente, "id"> = { nombre: "", especie: "Canino", raza: "", sexo: "Macho", fechaNac: "", color: "", peso: 0, tutor: "" };

const ESPECIE_COLOR: Record<string, string> = {
  Canino: "bg-blue-100 text-blue-700",
  Felino: "bg-purple-100 text-purple-700",
  Ave: "bg-yellow-100 text-yellow-700",
  Reptil: "bg-green-100 text-green-700",
  Otro: "bg-gray-100 text-gray-700",
};

export function PacientesPage() {
  const [pacientes, setPacientes] = useState(PACIENTES);
  const [search, setSearch] = useState("");
  const [filtroEspecie, setFiltroEspecie] = useState("Todos");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);

  const filtered = pacientes.filter((p) => {
    const matchSearch = p.nombre.toLowerCase().includes(search.toLowerCase()) || p.tutor.toLowerCase().includes(search.toLowerCase());
    const matchEspecie = filtroEspecie === "Todos" || p.especie === filtroEspecie;
    return matchSearch && matchEspecie;
  });

  const calcEdad = (fecha: string) => {
    if (!fecha) return "—";
    const diff = Date.now() - new Date(fecha).getTime();
    const años = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
    return años < 1 ? "< 1 año" : `${años} año${años > 1 ? "s" : ""}`;
  };

  const save = () => {
    if (!form.nombre) return;
    setPacientes((p) => [...p, { ...form, id: Date.now() }]);
    setModal(false);
    setForm(EMPTY);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-foreground">Pacientes</h2>
          <p className="text-muted-foreground text-sm mt-0.5">{pacientes.length} registrados</p>
        </div>
        <button
          onClick={() => setModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90 transition-opacity"
        >
          <Plus size={15} /> Nueva mascota
        </button>
      </div>

      <div className="flex gap-3 mb-5 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar mascota o tutor..."
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border bg-card text-sm outline-none focus:border-primary"
            style={{ borderColor: "var(--border)" }}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {["Todos", ...ESPECIES].map((e) => (
            <button
              key={e}
              onClick={() => setFiltroEspecie(e)}
              className={`px-3 py-2 rounded-lg text-sm transition-all ${filtroEspecie === e ? "bg-primary text-primary-foreground" : "border bg-card text-muted-foreground hover:bg-accent"}`}
              style={filtroEspecie !== e ? { borderColor: "var(--border)" } : undefined}
            >
              {e}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((p) => (
          <div key={p.id} className="bg-card rounded-xl border p-4 hover:shadow-sm transition-all cursor-pointer" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                  <PawPrint size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-foreground font-medium">{p.nombre}</p>
                  <p className="text-muted-foreground text-xs">{p.raza}</p>
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${ESPECIE_COLOR[p.especie] || ESPECIE_COLOR.Otro}`}>
                {p.especie}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center mt-4">
              <div className="bg-muted rounded-lg p-2">
                <p className="text-xs text-muted-foreground">Edad</p>
                <p className="text-foreground text-sm font-medium">{calcEdad(p.fechaNac)}</p>
              </div>
              <div className="bg-muted rounded-lg p-2">
                <p className="text-xs text-muted-foreground">Peso</p>
                <p className="text-foreground text-sm font-medium">{p.peso} kg</p>
              </div>
              <div className="bg-muted rounded-lg p-2">
                <p className="text-xs text-muted-foreground">Sexo</p>
                <p className="text-foreground text-sm font-medium">{p.sexo}</p>
              </div>
            </div>
            <p className="text-muted-foreground text-xs mt-3">Tutor: <span className="text-foreground">{p.tutor}</span></p>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground text-sm">No se encontraron pacientes</div>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-card rounded-2xl border w-full max-w-md p-6 max-h-[90vh] overflow-y-auto" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-foreground">Nueva Mascota</h3>
              <button onClick={() => setModal(false)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              {[
                { label: "Nombre", key: "nombre" },
                { label: "Raza", key: "raza" },
                { label: "Color", key: "color" },
                { label: "Fecha de nacimiento", key: "fechaNac", type: "date" },
                { label: "Peso (kg)", key: "peso", type: "number" },
                { label: "Tutor", key: "tutor" },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="block text-sm text-foreground mb-1.5">{label}</label>
                  <input
                    type={type || "text"}
                    value={(form as any)[key]}
                    onChange={(e) => setForm((p) => ({ ...p, [key]: type === "number" ? +e.target.value : e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary"
                    style={{ borderColor: "var(--border)" }}
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm text-foreground mb-1.5">Especie</label>
                <select
                  value={form.especie}
                  onChange={(e) => setForm((p) => ({ ...p, especie: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary"
                  style={{ borderColor: "var(--border)" }}
                >
                  {ESPECIES.map((e) => <option key={e}>{e}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-foreground mb-1.5">Sexo</label>
                <select
                  value={form.sexo}
                  onChange={(e) => setForm((p) => ({ ...p, sexo: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary"
                  style={{ borderColor: "var(--border)" }}
                >
                  <option>Macho</option><option>Hembra</option>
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
