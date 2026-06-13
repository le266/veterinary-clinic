import { useState } from "react";
import { Clock, CheckCircle, ArrowRight, PawPrint } from "lucide-react";

interface Paciente {
  id: number;
  paciente: string;
  tutor: string;
  tipo: string;
  horaLlegada: string;
  estado: "Esperando" | "En consulta" | "Atendido";
}

const INICIAL: Paciente[] = [
  { id: 1, paciente: "Rocky", tutor: "Carlos Pérez", tipo: "Cirugía", horaLlegada: "09:45", estado: "En consulta" },
  { id: 2, paciente: "Bella", tutor: "Ana Martínez", tipo: "Baño", horaLlegada: "10:20", estado: "Esperando" },
  { id: 3, paciente: "Mochi", tutor: "María González", tipo: "Peluquería", horaLlegada: "10:55", estado: "Esperando" },
  { id: 4, paciente: "Lola", tutor: "Laura Soto", tipo: "Consulta", horaLlegada: "11:10", estado: "Esperando" },
];

const minutosEspera = (hora: string) => {
  const [h, m] = hora.split(":").map(Number);
  const now = new Date();
  return Math.max(0, (now.getHours() - h) * 60 + (now.getMinutes() - m));
};

export function SalaEsperaPage() {
  const [sala, setSala] = useState(INICIAL);

  const avanzar = (id: number) => {
    setSala((p) =>
      p.map((item) => {
        if (item.id !== id) return item;
        if (item.estado === "Esperando") return { ...item, estado: "En consulta" };
        if (item.estado === "En consulta") return { ...item, estado: "Atendido" };
        return item;
      })
    );
  };

  const esperando = sala.filter((s) => s.estado === "Esperando");
  const enConsulta = sala.filter((s) => s.estado === "En consulta");
  const atendidos = sala.filter((s) => s.estado === "Atendido");

  const Column = ({ title, items, color, bg, action }: { title: string; items: Paciente[]; color: string; bg: string; action?: string }) => (
    <div className="flex-1">
      <div className={`flex items-center gap-2 mb-3 px-3 py-2 rounded-lg ${bg}`}>
        <span className={`w-2 h-2 rounded-full ${color.replace("text", "bg")}`} />
        <h3 className={`text-sm font-medium ${color}`}>{title}</h3>
        <span className={`ml-auto text-xs font-semibold ${color}`}>{items.length}</span>
      </div>
      <div className="space-y-3">
        {items.map((p) => (
          <div key={p.id} className="bg-card rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                  <PawPrint size={14} className="text-primary" />
                </div>
                <div>
                  <p className="text-foreground font-medium text-sm">{p.paciente}</p>
                  <p className="text-muted-foreground text-xs">{p.tutor}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3">
              <div>
                <span className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">{p.tipo}</span>
                <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1">
                  <Clock size={10} /> Llegó: {p.horaLlegada}
                  {p.estado === "Esperando" && (
                    <span className="text-orange-600 ml-1">· {minutosEspera(p.horaLlegada)} min</span>
                  )}
                </p>
              </div>
              {action && p.estado !== "Atendido" && (
                <button
                  onClick={() => avanzar(p.id)}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs hover:opacity-90 transition-opacity"
                >
                  {p.estado === "Esperando" ? <><ArrowRight size={12} /> Llamar</> : <><CheckCircle size={12} /> Finalizar</>}
                </button>
              )}
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="text-center py-8 text-muted-foreground text-sm border border-dashed rounded-xl" style={{ borderColor: "var(--border)" }}>
            Ninguno
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h2 className="text-foreground">Sala de Espera</h2>
        <p className="text-muted-foreground text-sm mt-0.5">{esperando.length} pacientes esperando · {enConsulta.length} en consulta</p>
      </div>

      <div className="flex gap-4">
        <Column title="Esperando" items={esperando} color="text-orange-600" bg="bg-orange-50" action="llamar" />
        <Column title="En Consulta" items={enConsulta} color="text-blue-600" bg="bg-blue-50" action="finalizar" />
        <Column title="Atendidos" items={atendidos} color="text-green-600" bg="bg-green-50" />
      </div>
    </div>
  );
}
