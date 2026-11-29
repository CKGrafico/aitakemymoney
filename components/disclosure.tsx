import type { ReactNode } from "react";

export function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="border-b py-4">
      <summary className="cursor-pointer text-lg font-semibold">{title}</summary>
      <div className="pt-5 pb-3">{children}</div>
    </details>
  );
}
