import { useState } from "react";
import { Wallet, TrendingUp, TrendingDown, LockKeyhole, UnlockKeyhole, Plus, X } from "lucide-react";

interface Movimiento {
  id: number;
  hora: string;
  descripcion: string;
  tipo: "ingreso" | "egreso";
  monto: number;
  metodo: string;
}

const MOVIMIENTOS: Movimiento[] = [
  { id: 1, hora: "08:05", descripcion: "Apertura de caja", tipo: "ingreso", monto: 200, metodo: "Efectivo" },
  { id: 2, hora: "09:15", descripcion: "Consulta - Luna (María G.)", tipo: "ingreso", monto: 85, metodo: "Efectivo" },
  { id: 3, hora: "10:30", descripcion: "Cirugía castración - Rocky", tipo: "ingreso", monto: 320, metodo: "Tarjeta" },
  { id: 4, hora: "11:00", descripcion: "Compra de gasas y algodón", tipo: "egreso", monto: 45, metodo: "Efectivo" },
  { id: 5, hora: "12:20", descripcion: "Venta alimento - Royal Canin", tipo: "ingreso", monto: 56, metodo: "Transferencia" },
  { id: 6, hora: "14:45", descripcion: "Vacuna antirrábica - Mochi", tipo: "ingreso", monto: 30, metodo: "Efectivo" },
];

export function CajaPage() {
  const [movimientos, setMovimientos] = useState(MOVIMIENTOS);
  const [cajaAbierta, setCajaAbierta] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ descripcion: "", tipo: "ingreso" as "ingreso" | "egreso", monto: 0, metodo: "Efectivo" });

  const ingresos = movimientos.filter((m) => m.tipo === "ingreso").reduce((s, m) => s + m.monto, 0);
  const egresos = movimientos.filter((m) => m.tipo === "egreso").reduce((s, m) => s + m.monto, 0);
  const saldo = ingresos - egresos;

  const save = () => {
    if (!form.descripcion || !form.monto) return;
    const hora = new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
    setMovimientos((p) => [...p, { ...form, id: Date.now(), hora }]);
    setModal(false);
    setForm({ descripcion: "", tipo: "ingreso", monto: 0, metodo: "Efectivo" });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-foreground">Caja Diaria</h2>
          <p className="text-muted-foreground text-sm mt-0.5">{new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })}</p>
        </div>
        <div className="flex items-center gap-3">
          {cajaAbierta && (
            <button onClick={() => setModal(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90">
              <Plus size={15} /> Movimiento
            </button>
          )}
          <button
            onClick={() => setCajaAbierta((p) => !p)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${cajaAbierta ? "bg-red-100 text-red-700 hover:bg-red-200" : "bg-green-100 text-green-700 hover:bg-green-200"}`}
          >
            {cajaAbierta ? <><LockKeyhole size={15} /> Cerrar caja</> : <><UnlockKeyhole size={15} /> Abrir caja</>}
          </button>
        </div>
      </div>

      {/* Resumen */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-card rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={16} className="text-green-600" />
            <span className="text-muted-foreground text-xs">Ingresos</span>
          </div>
          <p className="text-green-600 font-semibold text-xl">${ingresos.toFixed(2)}</p>
        </div>
        <div className="bg-card rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown size={16} className="text-red-500" />
            <span className="text-muted-foreground text-xs">Egresos</span>
          </div>
          <p className="text-red-500 font-semibold text-xl">${egresos.toFixed(2)}</p>
        </div>
        <div className="bg-primary rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Wallet size={16} className="text-primary-foreground/70" />
            <span className="text-primary-foreground/70 text-xs">Saldo en caja</span>
          </div>
          <p className="text-primary-foreground font-semibold text-xl">${saldo.toFixed(2)}</p>
        </div>
      </div>

      {!cajaAbierta && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-muted mb-5">
          <LockKeyhole size={16} className="text-muted-foreground" />
          <p className="text-muted-foreground text-sm">La caja está cerrada. Abrela para registrar movimientos.</p>
        </div>
      )}

      {/* Movimientos */}
      <div className="bg-card rounded-xl border overflow-hidden" style={{ borderColor: "var(--border)" }}>
        <div className="px-4 py-3 border-b bg-muted/50" style={{ borderColor: "var(--border)" }}>
          <p className="text-foreground text-sm font-medium">Movimientos del día</p>
        </div>
        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {movimientos.map((m) => (
            <div key={m.id} className="flex items-center gap-4 px-4 py-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${m.tipo === "ingreso" ? "bg-green-100" : "bg-red-100"}`}>
                {m.tipo === "ingreso" ? <TrendingUp size={14} className="text-green-600" /> : <TrendingDown size={14} className="text-red-500" />}
              </div>
              <div className="flex-1">
                <p className="text-foreground text-sm">{m.descripcion}</p>
                <p className="text-muted-foreground text-xs">{m.hora} · {m.metodo}</p>
              </div>
              <p className={`font-semibold ${m.tipo === "ingreso" ? "text-green-600" : "text-red-500"}`}>
                {m.tipo === "ingreso" ? "+" : "-"}${m.monto.toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-card rounded-2xl border w-full max-w-sm p-6" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-foreground">Nuevo Movimiento</h3>
              <button onClick={() => setModal(false)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-foreground mb-1.5">Tipo</label>
                <div className="grid grid-cols-2 gap-2">
                  {(["ingreso", "egreso"] as const).map((t) => (
                    <button key={t} onClick={() => setForm((p) => ({ ...p, tipo: t }))} className={`py-2.5 rounded-lg text-sm capitalize transition-all ${form.tipo === t ? "bg-primary text-primary-foreground" : "border text-muted-foreground"}`} style={form.tipo !== t ? { borderColor: "var(--border)" } : undefined}>{t}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm text-foreground mb-1.5">Descripción</label>
                <input value={form.descripcion} onChange={(e) => setForm((p) => ({ ...p, descripcion: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
              </div>
              <div>
                <label className="block text-sm text-foreground mb-1.5">Monto ($)</label>
                <input type="number" step="0.01" value={form.monto} onChange={(e) => setForm((p) => ({ ...p, monto: +e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
              </div>
              <div>
                <label className="block text-sm text-foreground mb-1.5">Método</label>
                <select value={form.metodo} onChange={(e) => setForm((p) => ({ ...p, metodo: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none" style={{ borderColor: "var(--border)" }}>
                  {["Efectivo", "Tarjeta", "Transferencia"].map((m) => <option key={m}>{m}</option>)}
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
