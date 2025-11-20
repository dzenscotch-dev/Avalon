import { CommandmentQuote } from "@/components/commandment-quote";
import { SectionCard } from "@/components/section-card";
import { commandments } from "@/lib/commandments";

export default function CommandmentsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-primary-400">Заповеди</p>
        <h1 className="text-3xl font-display">Набор принципов</h1>
        <p className="text-gray-300">Минимальный кодекс, который удерживает проекты в синхронизации.</p>
      </header>

      <SectionCard title="Список">
        <div className="grid gap-4 md:grid-cols-2">
          {commandments.map((item) => (
            <div key={item.id} className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-2">
              <p className="text-xs uppercase tracking-[0.25em] text-primary-400">#{item.id}</p>
              <p className="font-semibold text-gray-50">{item.text}</p>
              <p className="text-sm text-gray-400">{item.source}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Живая цитата" subtitle="Обновляется каждые несколько секунд.">
        <CommandmentQuote />
      </SectionCard>
    </div>
  );
}
