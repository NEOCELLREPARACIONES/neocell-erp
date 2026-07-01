import { dashboardMetrics } from "@/lib/constants/dashboard";
import DashboardCard from "@/components/dashboard/DashboardCard";

export default function DashboardMetrics() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {dashboardMetrics.map((metric) => (
        <DashboardCard key={metric.title} className="p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">
                {metric.title}
              </p>
              <p className="mt-4 text-4xl font-semibold text-slate-900">{metric.value}</p>
            </div>
            <div className="rounded-2xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">
              {metric.delta}
            </div>
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-600">{metric.description}</p>
        </DashboardCard>
      ))}
    </div>
  );
}
