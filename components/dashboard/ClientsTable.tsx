import type { Client } from "@/types/client";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

interface ClientsTableProps {
  clients: Client[];
}

export default function ClientsTable({ clients }: ClientsTableProps) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="px-6 py-4 font-semibold">Cliente</th>
              <th className="px-6 py-4 font-semibold">Empresa</th>
              <th className="px-6 py-4 font-semibold">Correo</th>
              <th className="px-6 py-4 font-semibold">Ciudad</th>
              <th className="px-6 py-4 font-semibold">Estado</th>
              <th className="px-6 py-4 font-semibold text-right">Solicitudes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {clients.map((client) => (
              <tr key={client.id} className="transition hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-900">{client.name}</td>
                <td className="px-6 py-4 text-slate-600">{client.company}</td>
                <td className="px-6 py-4 text-slate-600">{client.email}</td>
                <td className="px-6 py-4 text-slate-600">{client.city}</td>
                <td className="px-6 py-4">
                  <Badge variant={client.status === "Activo" ? "success" : client.status === "Prospecto" ? "info" : "warning"}>
                    {client.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-right font-semibold text-slate-900">{client.openRequests}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
