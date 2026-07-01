import type { HTMLAttributes, PropsWithChildren } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  accent?: boolean;
}

export default function Card({
  accent = false,
  className = "",
  children,
  ...props
}: PropsWithChildren<CardProps>) {
  return (
    <div
      className={`rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm ${accent ? "border-blue-100 bg-blue-50/50" : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
