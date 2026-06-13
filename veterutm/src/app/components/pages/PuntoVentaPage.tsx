import { useState } from "react";
import { Search, Plus, Minus, Trash2, ShoppingCart, CheckCircle } from "lucide-react";

interface Producto { id: number; nombre: string; precio: number; categoria: string }
interface Item { producto: Producto; cantidad: number }

const CATALOGO: Producto[] = [
  { id: 1, nombre: "Amoxicilina 500mg", precio: 3.50, categoria: "Medicamentos" },
  { id: 2, nombre: "Meloxicam 1mg", precio: 5.00, categoria: "Medicamentos" },
  { id: 3, nombre: "Nexgard Spectra L", precio: 22.00, categoria: "Antiparasitarios" },
  { id: 4, nombre: "Royal Canin Medium 1kg", precio: 28.00, categoria: "Alimentos" },
  { id: 5, nombre: "Hill's Prescription c/d", precio: 35.00, categoria: "Alimentos" },
  { id: 6, nombre: "Champú antipulgas", precio: 12.00, categoria: "Higiene" },
  { id: 7, nombre: "Correa ajustable M", precio: 15.00, categoria: "Accesorios" },
  { id: 8, nombre: "Collar isabelino M", precio: 8.00, categoria: "Accesorios" },
  { id: 9, nombre: "Arena sanitaria 5kg", precio: 9.50, categoria: "Higiene" },
];

export function PuntoVentaPage() {
  const [search, setSearch] = useState("");
  const [carrito, setCarrito] = useState<Item[]>([]);
  const [pago, setPago] = useState<"efectivo" | "tarjeta" | "transferencia">("efectivo");
  const [exito, setExito] = useState(false);

  const filtrado = CATALOGO.filter((p) => p.nombre.toLowerCase().includes(search.toLowerCase()));

  const agregar = (p: Producto) => {
    setCarrito((prev) => {
      const exist = prev.find((i) => i.producto.id === p.id);
      if (exist) return prev.map((i) => i.producto.id === p.id ? { ...i, cantidad: i.cantidad + 1 } : i);
      return [...prev, { producto: p, cantidad: 1 }];
    });
  };

  const cambiarCant = (id: number, delta: number) => {
    setCarrito((prev) =>
      prev.map((i) => i.producto.id === id ? { ...i, cantidad: Math.max(1, i.cantidad + delta) } : i)
    );
  };

  const quitar = (id: number) => setCarrito((p) => p.filter((i) => i.producto.id !== id));

  const total = carrito.reduce((s, i) => s + i.producto.precio * i.cantidad, 0);

  const cobrar = () => {
    setExito(true);
    setTimeout(() => { setExito(false); setCarrito([]); }, 2500);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-foreground mb-6">Punto de Venta</h2>

      <div className="flex gap-6 flex-col lg:flex-row">
        {/* Catálogo */}
        <div className="flex-1">
          <div className="relative mb-4">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar producto..." className="w-full pl-9 pr-4 py-2.5 rounded-lg border bg-card text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {filtrado.map((p) => (
              <button
                key={p.id}
                onClick={() => agregar(p)}
                className="text-left p-4 bg-card rounded-xl border hover:border-primary hover:shadow-sm transition-all active:scale-[0.98]"
                style={{ borderColor: "var(--border)" }}
              >
                <p className="text-foreground text-sm font-medium leading-tight">{p.nombre}</p>
                <p className="text-muted-foreground text-xs mt-1">{p.categoria}</p>
                <p className="text-primary font-semibold mt-2">${p.precio.toFixed(2)}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Carrito */}
        <div className="lg:w-72 shrink-0">
          <div className="bg-card rounded-xl border sticky top-6" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
              <ShoppingCart size={16} className="text-primary" />
              <h3 className="text-foreground text-sm">Carrito ({carrito.length})</h3>
            </div>

            {carrito.length === 0 ? (
              <div className="py-10 text-center text-muted-foreground text-sm">
                <ShoppingCart size={28} className="mx-auto mb-2 opacity-30" />
                Selecciona productos
              </div>
            ) : (
              <div className="p-3 space-y-2 max-h-72 overflow-y-auto">
                {carrito.map((item) => (
                  <div key={item.producto.id} className="flex items-center gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-foreground text-xs font-medium truncate">{item.producto.nombre}</p>
                      <p className="text-muted-foreground text-xs">${(item.producto.precio * item.cantidad).toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button onClick={() => cambiarCant(item.producto.id, -1)} className="w-6 h-6 rounded border flex items-center justify-center text-muted-foreground hover:bg-accent" style={{ borderColor: "var(--border)" }}><Minus size={11} /></button>
                      <span className="w-6 text-center text-sm text-foreground">{item.cantidad}</span>
                      <button onClick={() => cambiarCant(item.producto.id, 1)} className="w-6 h-6 rounded border flex items-center justify-center text-muted-foreground hover:bg-accent" style={{ borderColor: "var(--border)" }}><Plus size={11} /></button>
                      <button onClick={() => quitar(item.producto.id)} className="w-6 h-6 flex items-center justify-center text-red-400 hover:text-red-600"><Trash2 size={11} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t p-4 space-y-3" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">Total</span>
                <span className="text-foreground font-semibold">${total.toFixed(2)}</span>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-2">Método de pago</p>
                <div className="grid grid-cols-3 gap-1">
                  {(["efectivo", "tarjeta", "transferencia"] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setPago(m)}
                      className={`py-1.5 rounded-lg text-xs capitalize transition-all ${pago === m ? "bg-primary text-primary-foreground" : "border text-muted-foreground hover:bg-accent"}`}
                      style={pago !== m ? { borderColor: "var(--border)" } : undefined}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              {exito ? (
                <div className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-green-100 text-green-700 text-sm">
                  <CheckCircle size={15} /> ¡Venta registrada!
                </div>
              ) : (
                <button
                  onClick={cobrar}
                  disabled={carrito.length === 0}
                  className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Cobrar ${total.toFixed(2)}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
