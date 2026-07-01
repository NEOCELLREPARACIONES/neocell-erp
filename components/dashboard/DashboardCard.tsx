import type { HTMLAttributes, PropsWithChildren } from "react";

export default function DashboardCard({
  className = "",
  children,
  ...props
}: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div className={`rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm ${className}`} {...props}>
      {children}
    </div>
  );
}
