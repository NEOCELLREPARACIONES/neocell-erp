import AppShell from "@/components/layout/AppShell";
import ClientsFilters from "@/components/dashboard/ClientsFilters";
import ClientsTable from "@/components/dashboard/ClientsTable";
import ClientsPanel from "@/components/dashboard/ClientsPanel";
import { clientsData } from "@/lib/constants/clients";

export default function ClientsPage() {
  const selectedClient = clientsData[0];

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Clientes</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">Gestión de clientes</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                Visualiza y administra tus clientes con una experiencia responsive y profesional.
              </p>
            </div>
          </div>
        </div>

        <ClientsFilters selectedClient={selectedClient} />

        <div className="grid gap-6 xl:grid-cols-[1.45fr_0.75fr]">
          <ClientsTable clients={clientsData} />
          <ClientsPanel client={selectedClient} />
        </div>
      </div>
    </AppShell>
  );
}
