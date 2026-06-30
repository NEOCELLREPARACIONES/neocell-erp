import AppShell from "./components/layout/AppShell";
import DashboardEmptyState from "./components/dashboard/DashboardEmptyState";

export default function Home() {
  return (
    <AppShell>
      <DashboardEmptyState />
    </AppShell>
  );
}
