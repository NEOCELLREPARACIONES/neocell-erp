import Link from "next/link";
import { navItems } from "@/lib/constants/navigation";
import type { NavItem } from "@/types/dashboard";

function SidebarItem({ item }: { item: NavItem }) {
  return (
    <Link
      href={item.href}
      className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-white"
    >
      <span className="text-base">{item.icon}</span>
      {item.label}
    </Link>
  );
}

export default function Sidebar() {
  return (
    <aside className="flex h-full flex-col justify-between rounded-[28px] border border-slate-200 bg-slate-950 p-5 shadow-2xl shadow-black/10">
      <div>
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-blue-600 text-xl font-semibold text-white">
            N
          </div>
          <div>
            <p className="text-sm font-semibold text-white">NeoCell</p>
            <p className="text-xs text-slate-400">ERP empresarial</p>
          </div>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => (
            <SidebarItem key={item.label} item={item} />
          ))}
        </nav>
      </div>

      <div className="rounded-[28px] border border-slate-800/70 bg-slate-900/90 p-4 text-slate-300">
        <p className="text-sm font-semibold text-white">Infraestructura lista</p>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          El menú está preparado para crecer con módulos adicionales sin necesidad de refactorización.
        </p>
      </div>
    </aside>
  );
}
