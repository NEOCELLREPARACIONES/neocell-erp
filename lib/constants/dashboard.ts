import type { DashboardMetric, DashboardSummaryItem } from "@/types/dashboard";

export const dashboardMetrics: DashboardMetric[] = [
  {
    title: "Reparaciones activas",
    value: "28",
    delta: "+12%",
    description: "Vehículos en cola para diagnóstico y reparación.",
  },
  {
    title: "Ingresos estimados",
    value: "$18,400",
    delta: "+8%",
    description: "Facturación proyectada en el siguiente ciclo.",
  },
  {
    title: "Clientes nuevos",
    value: "14",
    delta: "+5%",
    description: "Contactos registrados esta semana.",
  },
  {
    title: "Productos en stock",
    value: "1,290",
    delta: "-3%",
    description: "Artículos disponibles para venta e instalación.",
  },
];

export const dashboardSummaryItems: DashboardSummaryItem[] = [
  {
    id: "1",
    title: "Cita rápida",
    value: "Revisión completa",
    status: "En progreso",
  },
  {
    id: "2",
    title: "Pedido de repuestos",
    value: "23 artículos",
    status: "Pendiente",
  },
  {
    id: "3",
    title: "Contacto cliente",
    value: "Llamada agendada",
    status: "Confirmado",
  },
];
