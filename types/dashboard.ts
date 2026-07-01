export interface NavItem {
  label: string;
  href: string;
  icon: string;
}

export interface DashboardMetric {
  title: string;
  value: string;
  delta: string;
  description: string;
}

export interface DashboardSummaryItem {
  id: string;
  title: string;
  value: string;
  status: string;
}
