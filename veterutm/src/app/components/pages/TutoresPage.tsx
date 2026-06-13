import { useState } from "react";
import { Search, Plus, Phone, Mail, MapPin, X } from "lucide-react";

interface Tutor {
  id: number;
  nombre: string;
  telefono: string;
  email: string;
  direccion: string;
  dni: string;
  mascotas: string[];
}

const TUTORES: Tutor[] = [
  { id: 1, nombre: "María González", telefono: "0412-555-1234", email: "maria@email.com", direccion: "Av. Principal 123", dni: "V-12345678", mascotas: ["Luna", "Mochi"] },
  { id: 2, nombre: "José Ramírez", telefono: "0424-555-5678", email: "jose@email.com", direccion: "Calle 5, Nro 45", dni: "V-23456789", mascotas: ["Max"] },
  { id: 3, nombre: "Ana Martínez", telefono: "0416-555-9012", email: "ana@email.com", direccion: "Urb. Los Pinos, Casa 7", dni: "V-34567890", mascotas: ["Bella", "Coco", "Nala"] },
  { id: 4, nombre: "Carlos Pérez", telefono: "0426-555-3456", email: "carlos@email.com", direccion: "Res. El Sol, Apto 3B", dni: "V-45678901", mascotas: ["Rocky"] },
  { id: 5, nombre: "Laura Soto", telefono: "0414-555-7890", email: "laura@email.com", direccion: "Av. Libertador 89", dni: "V-56789012", mascotas: ["Lola", "Simba"] },
];

const EMPTY: Tutor = { id: 0, nombre: "", telefono: "", email: "", direccion: "", dni: "", mascotas: [] };

export function TutoresPage() {
  const [tutores, setTutores] = useState(TUTORES);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);

  const filtered = tutores.filter((t) =>
    t.nombre.toLowerCase().includes(search.toLowerCase()) ||
    t.dni.includes(search) ||
    t.telefono.includes(search)
  );

  const save = () => {
    if (!form.nombre) return;
    setTutores((p) => [...p, { ...form, id: Date.now() }]);
    setModal(false);
    setForm(EMPTY);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-foreground">Tutores</h2>
          <p className="text-muted-foreground text-sm mt-0.5">{tutores.length} registrados</p>
        </div>
        <button
          onClick={() => setModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90 transition-opacity"
        >
          <Plus size={15} /> Nuevo tutor
        </button>
      </div>

      <div className="relative mb-5">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nombre, DNI o teléfono..."
          className="w-full pl-9 pr-4 py-2.5 rounded-lg border bg-card text-sm outline-none focus:border-primary"
          style={{ borderColor: "var(--border)" }}
        />
      </div>

      <div className="bg-card rounded-xl border overflow-hidden" style={{ borderColor: "var(--border)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50" style={{ borderColor: "var(--border)" }}>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">Nombre</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium hidden md:table-cell">Contacto</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium hidden lg:table-cell">DNI</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">Mascotas</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t, i) => (
              <tr
                key={t.id}
                className="border-b last:border-0 hover:bg-accent/50 transition-colors cursor-pointer"
                style={{ borderColor: "var(--border)" }}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-xs shrink-0">
                      {t.nombre.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-foreground font-medium">{t.nombre}</p>
                      <p className="text-muted-foreground text-xs flex items-center gap-1 md:hidden">
                        <Phone size={10} />{t.telefono}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <p className="text-foreground flex items-center gap-1.5"><Phone size={12} className="text-muted-foreground" />{t.telefono}</p>
                  <p className="text-muted-foreground text-xs flex items-center gap-1.5 mt-0.5"><Mail size={10} />{t.email}</p>
                </td>
                <td className="px-4 py-3 text-muted-foreground hidden lg:table-cell">{t.dni}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {t.mascotas.map((m) => (
                      <span key={m} className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded-full text-xs">{m}</span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground text-sm">No se encontraron tutores</div>
        )}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-card rounded-2xl border w-full max-w-md p-6" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-foreground">Nuevo Tutor</h3>
              <button onClick={() => setModal(false)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              {[
                { label: "Nombre completo", key: "nombre", type: "text" },
                { label: "DNI", key: "dni", type: "text" },
                { label: "Teléfono", key: "telefono", type: "tel" },
                { label: "Correo electrónico", key: "email", type: "email" },
                { label: "Dirección", key: "direccion", type: "text" },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="block text-sm text-foreground mb-1.5">{label}</label>
                  <input
                    type={type}
                    value={(form as any)[key]}
                    onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary"
                    style={{ borderColor: "var(--border)" }}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setModal(false)} className="flex-1 py-2.5 rounded-lg border text-sm text-muted-foreground hover:bg-accent transition-colors" style={{ borderColor: "var(--border)" }}>Cancelar</button>
              <button onClick={save} className="flex-1 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm hover:opacity-90 transition-opacity">Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
