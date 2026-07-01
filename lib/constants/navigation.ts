import type { NavItem } from "@/types/dashboard";

export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: "📊" },
  { label: "Reparaciones", href: "/reparaciones", icon: "🛠️" },
  { label: "Inventario", href: "/inventario", icon: "📦" },
  { label: "Clientes", href: "/clientes", icon: "👥" },
  { label: "Ventas", href: "/ventas", icon: "🧾" },
  { label: "Ajustes", href: "/ajustes", icon: "⚙️" },
];
