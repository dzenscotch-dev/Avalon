import { SectionCard } from "@/components/section-card";
import { VisualizerPlaceholder } from "@/components/visualizer-placeholder";

const experiments = [
  {
    title: "Цепочки решений",
    status: "Активно",
    description: "Исследуем цепочки LLM + симуляция, чтобы ускорить дизайн интерфейсов.",
  },
  {
    title: "Генерация метрик",
    status: "Черновик",
    description: "Автогенерация KPI по потокам данных с помощью агентных подсказок.",
  },
  {
    title: "UX-монитор",
    status: "Планируется",
    description: "Сбор субъективной обратной связи в реальном времени через легкий оверлей.",
  },
];

export default function ResearchPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-primary-400">Исследования</p>
        <h1 className="text-3xl font-display">Треки и отчеты</h1>
        <p className="text-gray-300">Направления, которые формируют следующие релизы.</p>
      </header>

      <SectionCard title="Активные треки">
        <div className="grid gap-4 md:grid-cols-3">
          {experiments.map((item) => (
            <div key={item.title} className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-2">
              <p className="text-xs uppercase tracking-[0.25em] text-primary-400">{item.status}</p>
              <p className="font-semibold text-gray-50">{item.title}</p>
              <p className="text-sm text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Граф исследований" subtitle="Placeholder для визуализации связей и результатов.">
        <VisualizerPlaceholder label="RESEARCH STREAM" />
      </SectionCard>
    </div>
  );
}
