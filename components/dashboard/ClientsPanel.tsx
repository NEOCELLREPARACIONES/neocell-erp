import type { Client } from "@/types/client";
import Badge from "@/components/ui/Badge";

interface ClientsPanelProps {
  client: Client;
}

export default function ClientsPanel({ client }: ClientsPanelProps) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-500">Cliente seleccionado</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900">{client.name}</h2>
        </div>
        <Badge variant={client.status === "Activo" ? "success" : client.status === "Prospecto" ? "info" : "warning"}>
          {client.status}
        </Badge>
      </div>

      <div className="space-y-4 text-sm text-slate-600">
        <div>
          <p className="text-slate-500">Empresa</p>
          <p className="mt-1 font-medium text-slate-900">{client.company}</p>
        </div>
        <div>
          <p className="text-slate-500">Email</p>
          <p className="mt-1 font-medium text-slate-900">{client.email}</p>
        </div>
        <div>
          <p className="text-slate-500">Teléfono</p>
          <p className="mt-1 font-medium text-slate-900">{client.phone}</p>
        </div>
        <div>
          <p className="text-slate-500">Ciudad</p>
          <p className="mt-1 font-medium text-slate-900">{client.city}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-slate-500">Último servicio</p>
            <p className="mt-1 font-medium text-slate-900">{client.lastService}</p>
          </div>
          <div>
            <p className="text-slate-500">Solicitudes abiertas</p>
            <p className="mt-1 font-medium text-slate-900">{client.openRequests}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
