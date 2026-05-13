import type { ReactNode } from "react";

type Props = {
  label: string;
  value: ReactNode;
  highlight?: boolean;
};

export function SpecRow({ label, value, highlight = false }: Props) {
  return (
    <div
      className={`flex items-start justify-between gap-4 border-b border-border py-3 last:border-0 ${
        highlight ? "font-medium text-text" : "text-text-muted"
      }`}
    >
      <span className="shrink-0 text-sm">{label}</span>
      <span className={`text-right text-sm ${highlight ? "text-text" : "text-text-muted"}`}>
        {value}
      </span>
    </div>
  );
}

type SpecTableProps = {
  children: ReactNode;
  className?: string;
};

export function SpecTable({ children, className }: SpecTableProps) {
  return (
    <div
      className={`not-prose my-6 rounded-lg border border-border bg-bg-subtle px-5 ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
