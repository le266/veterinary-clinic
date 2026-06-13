import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const INGRESOS_MES = [
  { mes: "Ene", ingresos: 3200 },
  { mes: "Feb", ingresos: 2900 },
  { mes: "Mar", ingresos: 4100 },
  { mes: "Abr", ingresos: 3750 },
  { mes: "May", ingresos: 4800 },
  { mes: "Jun", ingresos: 2600 },
];

const SERVICIOS = [
  { name: "Consultas", value: 42, color: "#1e6b4a" },
  { name: "Cirugías", value: 18, color: "#2d9c6e" },
  { name: "Baño/Peluquería", value: 25, color: "#5bc49a" },
  { name: "Vacunas", value: 15, color: "#a8dfc5" },
];

const CITAS_SEMANA = [
  { dia: "Lun", citas: 12, atendidas: 11 },
  { dia: "Mar", citas: 15, atendidas: 14 },
  { dia: "Mié", citas: 9, atendidas: 9 },
  { dia: "Jue", citas: 18, atendidas: 16 },
  { dia: "Vie", citas: 14, atendidas: 13 },
  { dia: "Sáb", citas: 7, atendidas: 7 },
];

const VETS = [
  { nombre: "Dra. Sánchez", consultas: 68, porcentaje: 57 },
  { nombre: "Dr. Méndez", consultas: 52, porcentaje: 43 },
];

const STAT = ({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) => (
  <div className="bg-card rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
    <p className="text-muted-foreground text-xs mb-1">{label}</p>
    <p className={`font-semibold text-2xl ${color}`}>{value}</p>
    <p className="text-muted-foreground text-xs mt-1">{sub}</p>
  </div>
);

export function ReportesPage() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h2 className="text-foreground">Reportes y Gerencia</h2>
        <p className="text-muted-foreground text-sm mt-0.5">Estadísticas de junio 2026</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <STAT label="Ingresos del mes" value="$2,600" sub="+12% vs mayo" color="text-green-600" />
        <STAT label="Citas atendidas" value="75" sub="de 75 programadas" color="text-primary" />
        <STAT label="Nuevos pacientes" value="14" sub="este mes" color="text-blue-600" />
        <STAT label="Productos vendidos" value="89" sub="artículos" color="text-purple-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Ingresos por mes */}
        <div className="bg-card rounded-xl border p-5" style={{ borderColor: "var(--border)" }}>
          <h3 className="text-foreground text-sm font-medium mb-4">Ingresos mensuales 2026</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={INGRESOS_MES} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="mes" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
              <Tooltip formatter={(v: number) => [`$${v}`, "Ingresos"]} contentStyle={{ borderRadius: 8, border: "1px solid var(--border)", fontSize: 12 }} />
              <Bar dataKey="ingresos" fill="#1e6b4a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Citas semana */}
        <div className="bg-card rounded-xl border p-5" style={{ borderColor: "var(--border)" }}>
          <h3 className="text-foreground text-sm font-medium mb-4">Citas esta semana</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={CITAS_SEMANA}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="dia" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid var(--border)", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="citas" stroke="#1e6b4a" strokeWidth={2} dot={{ r: 4 }} name="Programadas" />
              <Line type="monotone" dataKey="atendidas" stroke="#5bc49a" strokeWidth={2} dot={{ r: 4 }} name="Atendidas" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Servicios */}
        <div className="bg-card rounded-xl border p-5" style={{ borderColor: "var(--border)" }}>
          <h3 className="text-foreground text-sm font-medium mb-4">Servicios más solicitados</h3>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={140} height={140}>
              <PieChart>
                <Pie data={SERVICIOS} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                  {SERVICIOS.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {SERVICIOS.map((s) => (
                <div key={s.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-sm text-foreground flex-1">{s.name}</span>
                  <span className="text-muted-foreground text-xs">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Veterinarios */}
        <div className="bg-card rounded-xl border p-5" style={{ borderColor: "var(--border)" }}>
          <h3 className="text-foreground text-sm font-medium mb-4">Rendimiento por veterinario</h3>
          <div className="space-y-5">
            {VETS.map((v) => (
              <div key={v.nombre}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-foreground text-sm font-medium">{v.nombre}</p>
                    <p className="text-muted-foreground text-xs">{v.consultas} consultas</p>
                  </div>
                  <span className="text-primary font-semibold text-sm">{v.porcentaje}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${v.porcentaje}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t grid grid-cols-2 gap-4" style={{ borderColor: "var(--border)" }}>
            <div className="bg-secondary rounded-lg p-3">
              <p className="text-muted-foreground text-xs">Pacientes nuevos</p>
              <p className="text-foreground font-semibold mt-0.5">14 este mes</p>
            </div>
            <div className="bg-secondary rounded-lg p-3">
              <p className="text-muted-foreground text-xs">Ticket promedio</p>
              <p className="text-foreground font-semibold mt-0.5">$78.40</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
