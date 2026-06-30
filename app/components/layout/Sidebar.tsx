import Link from "next/link";

const navItems = [
  { label: "Dashboard", href: "#", icon: "◉" },
  { label: "Reparaciones", href: "#", icon: "🛠" },
  { label: "Clientes", href: "#", icon: "👥" },
  { label: "Productos", href: "#", icon: "📦" },
  { label: "Ventas", href: "#", icon: "🧾" },
  { label: "Configuración", href: "#", icon: "⚙" },
];

export default function Sidebar() {
  return (
    <aside className="flex h-full flex-col justify-between rounded-[28px] border border-slate-800/70 bg-slate-950/95 p-5 shadow-2xl shadow-black/20">
      <div>
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-lg font-semibold text-white">
            N
          </div>
          <div>
            <p className="text-sm font-semibold text-white">NeoCell</p>
            <p className="text-xs text-slate-400">ERP Suite</p>
          </div>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
        <p className="text-sm font-semibold text-white">Módulo base</p>
        <p className="mt-1 text-sm text-slate-400">
          La estructura visual está lista para crecer con nuevas vistas.
        </p>
      </div>
    </aside>
  );
}
