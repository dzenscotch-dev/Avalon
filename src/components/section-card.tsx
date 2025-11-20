import { ReactNode } from "react";

export function SectionCard({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section className="card-surface p-6 lg:p-8 space-y-4 glow-ring">
      <div className="space-y-1">
        <h2 className="text-2xl font-display tracking-wide text-primary-400">{title}</h2>
        {subtitle ? <p className="text-sm text-gray-400">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}
