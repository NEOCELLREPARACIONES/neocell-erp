import AppShell from "@/components/layout/AppShell";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DashboardMetrics from "@/components/dashboard/DashboardMetrics";
import DashboardSummary from "@/components/dashboard/DashboardSummary";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <DashboardHeader />

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.75fr]">
          <DashboardMetrics />
          <DashboardSummary />
        </div>
      </div>
    </AppShell>
  );
}
