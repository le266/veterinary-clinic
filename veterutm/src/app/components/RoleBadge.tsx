import { ShieldCheck, Stethoscope, ClipboardList } from "lucide-react";
import type { UserRole } from "./LoginPage";

const CONFIG: Record<UserRole, { label: string; icon: React.ReactNode; className: string }> = {
  admin: {
    label: "Administrador",
    icon: <ShieldCheck size={13} />,
    className: "bg-purple-100 text-purple-700 border-purple-200",
  },
  veterinario: {
    label: "Veterinario",
    icon: <Stethoscope size={13} />,
    className: "bg-teal-100 text-teal-700 border-teal-200",
  },
  recepcionista: {
    label: "Recepcionista",
    icon: <ClipboardList size={13} />,
    className: "bg-amber-100 text-amber-700 border-amber-200",
  },
};

export function RoleBadge({ role }: { role: UserRole }) {
  const { label, icon, className } = CONFIG[role];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${className}`}>
      {icon}
      {label}
    </span>
  );
}
