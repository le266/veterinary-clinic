import { useState } from "react";
import { Search, Plus, X, AlertTriangle, Package } from "lucide-react";

interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  stock: number;
  stockMin: number;
  precio: number;
  unidad: string;
}

const PRODUCTOS: Producto[] = [
  { id: 1, nombre: "Amoxicilina 500mg", categoria: "Antibióticos", stock: 45, stockMin: 20, precio: 3.50, unidad: "comprimido" },
  { id: 2, nombre: "Metronidazol 250mg", categoria: "Antibióticos", stock: 8, stockMin: 15, precio: 2.80, unidad: "comprimido" },
  { id: 3, nombre: "Meloxicam 1mg/kg", categoria: "Analgésicos", stock: 22, stockMin: 10, precio: 5.00, unidad: "ml" },
  { id: 4, nombre: "Omeprazol 20mg", categoria: "Gastroprotectores", stock: 30, stockMin: 10, precio: 1.50, unidad: "comprimido" },
  { id: 5, nombre: "Royal Canin Medium", categoria: "Alimentos", stock: 12, stockMin: 5, precio: 28.00, unidad: "kg" },
  { id: 6, nombre: "Hill's Prescription c/d", categoria: "Alimentos", stock: 3, stockMin: 5, precio: 35.00, unidad: "kg" },
  { id: 7, nombre: "Champú antipulgas", categoria: "Higiene", stock: 18, stockMin: 8, precio: 12.00, unidad: "frasco" },
  { id: 8, nombre: "Correa ajustable M", categoria: "Accesorios", stock: 7, stockMin: 5, precio: 15.00, unidad: "unidad" },
  { id: 9, nombre: "Nexgard Spectra L", categoria: "Antiparasitarios", stock: 4, stockMin: 10, precio: 22.00, unidad: "comprimido" },
];

const CATS = ["Todos", "Antibióticos", "Analgésicos", "Gastroprotectores", "Alimentos", "Higiene", "Accesorios", "Antiparasitarios"];
const EMPTY: Omit<Producto, "id"> = { nombre: "", categoria: "Antibióticos", stock: 0, stockMin: 10, precio: 0, unidad: "unidad" };

export function InventarioPage() {
  const [productos, setProductos] = useState(PRODUCTOS);
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("Todos");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);

  const filtered = productos.filter((p) => {
    const ms = p.nombre.toLowerCase().includes(search.toLowerCase());
    const mc = cat === "Todos" || p.categoria === cat;
    return ms && mc;
  });

  const agotando = productos.filter((p) => p.stock <= p.stockMin);

  const save = () => {
    if (!form.nombre) return;
    setProductos((p) => [...p, { ...form, id: Date.now() }]);
    setModal(false);
    setForm(EMPTY);
  };

  const stockColor = (p: Producto) => {
    if (p.stock === 0) return "text-red-600 bg-red-50";
    if (p.stock <= p.stockMin) return "text-orange-600 bg-orange-50";
    return "text-green-600 bg-green-50";
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-foreground">Inventario</h2>
          <p className="text-muted-foreground text-sm mt-0.5">{productos.length} productos</p>
        </div>
        <button onClick={() => setModal(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90">
          <Plus size={15} /> Agregar producto
        </button>
      </div>

      {agotando.length > 0 && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-orange-50 border border-orange-200 mb-5">
          <AlertTriangle size={16} className="text-orange-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-orange-700 text-sm font-medium">Stock bajo en {agotando.length} producto{agotando.length > 1 ? "s" : ""}</p>
            <p className="text-orange-600 text-xs mt-0.5">{agotando.map((p) => p.nombre).join(", ")}</p>
          </div>
        </div>
      )}

      <div className="flex gap-3 mb-5 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar producto..." className="w-full pl-9 pr-4 py-2.5 rounded-lg border bg-card text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
        </div>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="px-3 py-2.5 rounded-lg border bg-card text-sm outline-none" style={{ borderColor: "var(--border)" }}>
          {CATS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="bg-card rounded-xl border overflow-hidden" style={{ borderColor: "var(--border)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50" style={{ borderColor: "var(--border)" }}>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">Producto</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium hidden md:table-cell">Categoría</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">Stock</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium hidden sm:table-cell">Precio</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b last:border-0 hover:bg-accent/30" style={{ borderColor: "var(--border)" }}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Package size={14} className="text-muted-foreground shrink-0" />
                    <span className="text-foreground font-medium">{p.nombre}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{p.categoria}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${stockColor(p)}`}>
                    {p.stock <= p.stockMin && p.stock > 0 && <AlertTriangle size={10} />}
                    {p.stock} {p.unidad}s
                  </span>
                </td>
                <td className="px-4 py-3 text-foreground hidden sm:table-cell">${p.precio.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-card rounded-2xl border w-full max-w-sm p-6" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-foreground">Nuevo Producto</h3>
              <button onClick={() => setModal(false)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              {[{ label: "Nombre", key: "nombre" }, { label: "Unidad", key: "unidad" }].map(({ label, key }) => (
                <div key={key}>
                  <label className="block text-sm text-foreground mb-1.5">{label}</label>
                  <input value={(form as any)[key]} onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-3">
                {[{ label: "Stock actual", key: "stock" }, { label: "Stock mínimo", key: "stockMin" }, { label: "Precio ($)", key: "precio" }].map(({ label, key }) => (
                  <div key={key}>
                    <label className="block text-sm text-foreground mb-1.5">{label}</label>
                    <input type="number" step="0.01" value={(form as any)[key]} onChange={(e) => setForm((p) => ({ ...p, [key]: +e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-sm text-foreground mb-1.5">Categoría</label>
                <select value={form.categoria} onChange={(e) => setForm((p) => ({ ...p, categoria: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none" style={{ borderColor: "var(--border)" }}>
                  {CATS.filter((c) => c !== "Todos").map((c) => <option key={c}>{c}</option>)}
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
