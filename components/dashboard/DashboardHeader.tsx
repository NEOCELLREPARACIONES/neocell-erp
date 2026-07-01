import Badge from "@/components/ui/Badge";

export default function DashboardHeader() {
  return (
    <section className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-100 p-8 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
            Bienvenido de nuevo
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            NeoCell ERP listo para crecer
          </h2>
          <p className="mt-4 max-w-2xl text-base text-slate-600">
            Panel de control preparado como base escalable para un ERP completo de servicios, inventario y ventas.
          </p>
        </div>

        <Badge variant="info">Infraestructura preparada</Badge>
      </div>
    </section>
  );
}
