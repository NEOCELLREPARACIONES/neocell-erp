import { dashboardSummaryItems } from "@/lib/constants/dashboard";
import DashboardCard from "@/components/dashboard/DashboardCard";
import Badge from "@/components/ui/Badge";

export default function DashboardSummary() {
  return (
    <DashboardCard>
      <div className="flex items-center justify-between gap-4 pb-4">
        <div>
          <p className="text-sm font-semibold text-slate-500">Resumen rápido</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900">Actividad reciente</h3>
        </div>
        <Badge variant="success">Simulado</Badge>
      </div>

      <div className="space-y-4">
        {dashboardSummaryItems.map((item) => (
          <div key={item.id} className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                <p className="mt-1 text-sm text-slate-500">{item.value}</p>
              </div>
              <Badge variant={item.status === "En progreso" ? "info" : item.status === "Pendiente" ? "warning" : "success"}>
                {item.status}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}
