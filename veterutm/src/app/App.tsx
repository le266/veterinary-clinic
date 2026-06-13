import { useState } from "react";
import { LoginPage } from "./components/LoginPage";
import { Layout, type PageId } from "./components/Layout";
import type { AuthUser, UserRole } from "./components/LoginPage";

import { TutoresPage } from "./components/pages/TutoresPage";
import { PacientesPage } from "./components/pages/PacientesPage";
import { AgendaPage } from "./components/pages/AgendaPage";
import { SalaEsperaPage } from "./components/pages/SalaEsperaPage";
import { HistoriaClinicaPage } from "./components/pages/HistoriaClinicaPage";
import { PlanSanitarioPage } from "./components/pages/PlanSanitarioPage";
import { RecetarioPage } from "./components/pages/RecetarioPage";
import { ResultadosPage } from "./components/pages/ResultadosPage";
import { HospitalizacionPage } from "./components/pages/HospitalizacionPage";
import { InventarioPage } from "./components/pages/InventarioPage";
import { PuntoVentaPage } from "./components/pages/PuntoVentaPage";
import { FacturacionPage } from "./components/pages/FacturacionPage";
import { CajaPage } from "./components/pages/CajaPage";
import { ReportesPage } from "./components/pages/ReportesPage";

{/* MARKER-MAKE-KIT-INVOKED */}

const DEFAULT_PAGE: Record<UserRole, PageId> = {
  admin: "agenda",
  veterinario: "agenda",
  recepcionista: "agenda",
};

const PAGES: Record<PageId, React.ReactNode> = {
  tutores: <TutoresPage />,
  pacientes: <PacientesPage />,
  agenda: <AgendaPage />,
  "sala-espera": <SalaEsperaPage />,
  historia: <HistoriaClinicaPage />,
  "plan-sanitario": <PlanSanitarioPage />,
  recetario: <RecetarioPage />,
  resultados: <ResultadosPage />,
  hospitalizacion: <HospitalizacionPage />,
  inventario: <InventarioPage />,
  "punto-venta": <PuntoVentaPage />,
  facturacion: <FacturacionPage />,
  caja: <CajaPage />,
  reportes: <ReportesPage />,
};

export default function App() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [page, setPage] = useState<PageId>("agenda");

  const handleLogin = (u: AuthUser) => {
    setUser(u);
    setPage(DEFAULT_PAGE[u.role]);
  };

  if (!user) return <LoginPage onLogin={handleLogin} />;

  return (
    <Layout user={user} onLogout={() => setUser(null)} activePage={page} onNavigate={setPage}>
      {PAGES[page]}
    </Layout>
  );
}
