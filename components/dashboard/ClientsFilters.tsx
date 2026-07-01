import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import type { Client } from "@/types/client";

interface ClientsFiltersProps {
  selectedClient?: Client;
}

export default function ClientsFilters({ selectedClient }: ClientsFiltersProps) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid flex-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600">Buscar cliente</label>
            <Input placeholder="Nombre, email o empresa" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600">Filtrar por ciudad</label>
            <Input placeholder="Buenos Aires, Córdoba..." />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button type="button" variant="secondary">
            Limpiar filtros
          </Button>
          <Button type="button">Nuevo cliente</Button>
        </div>
      </div>

      <div className="mt-6 rounded-3xl bg-slate-50 p-4 text-sm text-slate-500">
        <p className="font-semibold text-slate-700">Información de selección</p>
        <p className="mt-2">
          {selectedClient ? (
            <>Cliente seleccionado: {selectedClient.name}</>
          ) : (
            <>Selecciona una fila para ver detalles del cliente en el panel lateral.</>
          )}
        </p>
      </div>
    </div>
  );
}
