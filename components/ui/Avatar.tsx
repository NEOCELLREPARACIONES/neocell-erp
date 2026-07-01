import type { HTMLAttributes } from "react";

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  subtitle?: string;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part.at(0)?.toUpperCase() ?? "")
    .slice(0, 2)
    .join("");
}

export default function Avatar({
  name,
  subtitle,
  className = "",
  ...props
}: AvatarProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`} {...props}>
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold text-white">
        {getInitials(name)}
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-900">{name}</p>
        {subtitle ? <p className="text-xs text-slate-500">{subtitle}</p> : null}
      </div>
    </div>
  );
}
