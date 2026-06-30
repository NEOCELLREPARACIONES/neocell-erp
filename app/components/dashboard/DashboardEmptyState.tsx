export default function DashboardEmptyState() {
  return (
    <section className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-8 shadow-sm">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
          Módulo inicial
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-slate-900">
          Dashboard principal vacío
        </h2>
        <p className="mt-4 text-base text-slate-600">
          Aquí se colocarán los widgets, métricas y resúmenes del ERP cuando se
          agregue la lógica de negocio.
        </p>
      </div>
    </section>
  );
}
