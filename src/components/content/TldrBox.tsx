import type { ReactNode } from "react";

type Props = { children: ReactNode };

export function TldrBox({ children }: Props) {
  return (
    <div className="not-prose my-8 rounded-r-lg border-l-4 border-accent bg-accent-bg px-6 py-5">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
        Quick verdict
      </p>
      <div className="text-base leading-relaxed text-accent-text">{children}</div>
    </div>
  );
}
