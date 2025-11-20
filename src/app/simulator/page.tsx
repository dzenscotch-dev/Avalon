import { SectionCard } from "@/components/section-card";
import { VisualizerPlaceholder } from "@/components/visualizer-placeholder";

const knobs = [
  {
    label: "Итерация",
    description: "Скорость циклов и глубина логирования экспериментов.",
  },
  {
    label: "Гипотезы",
    description: "Параллельные ветви для проверки альтернативных сценариев.",
  },
  {
    label: "Отклик",
    description: "Метрики обратной связи: время, точность, субъективный wow." ,
  },
];

export default function SimulatorPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-primary-400">Симулятор</p>
        <h1 className="text-3xl font-display">Песочница гипотез</h1>
        <p className="text-gray-300">Управляемые ручки, поток данных и выводы для принятия решений.</p>
      </header>

      <SectionCard title="Панель">
        <div className="grid gap-4 md:grid-cols-3">
          {knobs.map((item) => (
            <div key={item.label} className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-2">
              <p className="text-xs uppercase tracking-[0.25em] text-primary-400">{item.label}</p>
              <p className="text-sm text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Визуальная сцена" subtitle="Placeholder для 3D/streaming визуализации симулятора.">
        <VisualizerPlaceholder label="SIMULATION CANVAS" />
      </SectionCard>
    </div>
  );
}
