import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
            NeoCell ERP
          </p>
          <h1 className="text-2xl font-semibold text-slate-900">Panel de control</h1>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="hidden sm:block sm:w-[280px]">
            <Input placeholder="Buscar módulos, clientes o reparaciones" />
          </div>
          <div className="flex items-center gap-3">
            <Button type="button" variant="secondary" className="hidden sm:inline-flex">
              Nuevo elemento
            </Button>
            <Avatar name="Nicolás Romero" subtitle="Administrador" />
          </div>
        </div>
      </div>
    </header>
  );
}
