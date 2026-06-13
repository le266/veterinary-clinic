import { useState } from "react";
import { Receipt, CheckCircle, Clock, AlertCircle, Plus, X, Eye } from "lucide-react";

interface Factura {
  id: number;
  numero: string;
  fecha: string;
  cliente: string;
  concepto: string;
  total: number;
  metodoPago: string;
  estado: "Pagada" | "Pendiente" | "Vencida";
}

const FACTURAS: Factura[] = [
  { id: 1, numero: "F-0001", fecha: "2026-06-13", cliente: "María González", concepto: "Consulta + Medicamentos", total: 85.00, metodoPago: "Efectivo", estado: "Pagada" },
  { id: 2, numero: "F-0002", fecha: "2026-06-12", cliente: "Carlos Pérez", concepto: "Cirugía castración", total: 320.00, metodoPago: "Tarjeta", estado: "Pagada" },
  { id: 3, numero: "F-0003", fecha: "2026-06-11", cliente: "Ana Martínez", concepto: "Baño + Peluquería", total: 45.00, metodoPago: "—", estado: "Pendiente" },
  { id: 4, numero: "F-0004", fecha: "2026-06-10", cliente: "José Ramírez", concepto: "Control post-operatorio", total: 55.00, metodoPago: "—", estado: "Vencida" },
  { id: 5, numero: "F-0005", fecha: "2026-06-09", cliente: "Laura Soto", concepto: "Vacuna antirrábica", total: 30.00, metodoPago: "Transferencia", estado: "Pagada" },
];

const ESTADO_CONFIG = {
  Pagada: { color: "text-green-700", bg: "bg-green-100 border-green-200", icon: <CheckCircle size={13} /> },
  Pendiente: { color: "text-yellow-700", bg: "bg-yellow-100 border-yellow-200", icon: <Clock size={13} /> },
  Vencida: { color: "text-red-700", bg: "bg-red-100 border-red-200", icon: <AlertCircle size={13} /> },
};

const EMPTY: Omit<Factura, "id" | "numero"> = {
  fecha: new Date().toISOString().split("T")[0],
  cliente: "", concepto: "", total: 0, metodoPago: "Efectivo", estado: "Pagada",
};

export function FacturacionPage() {
  const [facturas, setFacturas] = useState(FACTURAS);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);

  const totales = {
    cobrado: facturas.filter((f) => f.estado === "Pagada").reduce((s, f) => s + f.total, 0),
    pendiente: facturas.filter((f) => f.estado !== "Pagada").reduce((s, f) => s + f.total, 0),
  };

  const save = () => {
    if (!form.cliente || !form.concepto) return;
    const numero = `F-${String(facturas.length + 1).padStart(4, "0")}`;
    setFacturas((p) => [{ ...form, id: Date.now(), numero }, ...p]);
    setModal(false);
    setForm(EMPTY);
  };

  const marcarPagada = (id: number) => {
    setFacturas((p) => p.map((f) => f.id === id ? { ...f, estado: "Pagada", metodoPago: "Efectivo" } : f));
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-foreground">Facturación</h2>
        <button onClick={() => setModal(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90">
          <Plus size={15} /> Nueva factura
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Total cobrado", value: `$${totales.cobrado.toFixed(2)}`, color: "text-green-600", bg: "bg-green-50" },
          { label: "Por cobrar", value: `$${totales.pendiente.toFixed(2)}`, color: "text-orange-600", bg: "bg-orange-50" },
          { label: "Facturas hoy", value: facturas.filter((f) => f.fecha === new Date().toISOString().split("T")[0]).length, color: "text-primary", bg: "bg-secondary" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl p-4 ${s.bg}`}>
            <p className={`font-semibold text-xl ${s.color}`}>{s.value}</p>
            <p className="text-muted-foreground text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-xl border overflow-hidden" style={{ borderColor: "var(--border)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50" style={{ borderColor: "var(--border)" }}>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">Nro.</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">Cliente</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium hidden md:table-cell">Concepto</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">Total</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium hidden sm:table-cell">Pago</th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">Estado</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {facturas.map((f) => {
              const c = ESTADO_CONFIG[f.estado];
              return (
                <tr key={f.id} className="border-b last:border-0 hover:bg-accent/30" style={{ borderColor: "var(--border)" }}>
                  <td className="px-4 py-3 text-muted-foreground">{f.numero}</td>
                  <td className="px-4 py-3 text-foreground font-medium">{f.cliente}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{f.concepto}</td>
                  <td className="px-4 py-3 text-foreground font-semibold">${f.total.toFixed(2)}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{f.metodoPago}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${c.color} ${c.bg}`}>
                      {c.icon}{f.estado}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {f.estado !== "Pagada" && (
                      <button onClick={() => marcarPagada(f.id)} className="text-xs text-primary hover:underline">Cobrar</button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-card rounded-2xl border w-full max-w-sm p-6" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-foreground">Nueva Factura</h3>
              <button onClick={() => setModal(false)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              {[{ label: "Cliente", key: "cliente" }, { label: "Concepto", key: "concepto" }].map(({ label, key }) => (
                <div key={key}>
                  <label className="block text-sm text-foreground mb-1.5">{label}</label>
                  <input value={(form as any)[key]} onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
                </div>
              ))}
              <div>
                <label className="block text-sm text-foreground mb-1.5">Total ($)</label>
                <input type="number" step="0.01" value={form.total} onChange={(e) => setForm((p) => ({ ...p, total: +e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none focus:border-primary" style={{ borderColor: "var(--border)" }} />
              </div>
              <div>
                <label className="block text-sm text-foreground mb-1.5">Método de pago</label>
                <select value={form.metodoPago} onChange={(e) => setForm((p) => ({ ...p, metodoPago: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none" style={{ borderColor: "var(--border)" }}>
                  {["Efectivo", "Tarjeta", "Transferencia"].map((m) => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-foreground mb-1.5">Estado</label>
                <select value={form.estado} onChange={(e) => setForm((p) => ({ ...p, estado: e.target.value as any }))} className="w-full px-3 py-2.5 rounded-lg border bg-input-background text-sm outline-none" style={{ borderColor: "var(--border)" }}>
                  {["Pagada", "Pendiente"].map((e) => <option key={e}>{e}</option>)}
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
