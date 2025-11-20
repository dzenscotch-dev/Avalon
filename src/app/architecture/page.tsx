import { SectionCard } from "@/components/section-card";
import { VisualizerPlaceholder } from "@/components/visualizer-placeholder";

const layers = [
  {
    title: "Слой сигналов",
    description: "Сбор телеметрии и маршрутизация событий через очереди и потоковые шины.",
  },
  {
    title: "Слой моделей",
    description: "ML/симуляционные ядра с быстрым A/B и управляемыми гиперпараметрами.",
  },
  {
    title: "Слой интерфейсов",
    description: "UI/канвас для визуализаций и API для внешних интеграций." ,
  },
];

export default function ArchitecturePage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-primary-400">Архитектура</p>
        <h1 className="text-3xl font-display">Каркас систем Avalon</h1>
        <p className="text-gray-300">Модули, которые держат симуляции в фокусе и дают обратную связь.</p>
      </header>

      <SectionCard title="Слои" subtitle="Три основных пласта, которые разворачиваются параллельно.">
        <ul className="space-y-4 text-gray-200">
          {layers.map((layer) => (
            <li key={layer.title} className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800">
              <p className="font-semibold text-primary-400">{layer.title}</p>
              <p className="text-sm text-gray-400">{layer.description}</p>
            </li>
          ))}
        </ul>
      </SectionCard>

      <SectionCard title="3D-карта" subtitle="Placeholder для пространственного вида систем." >
        <VisualizerPlaceholder label="ARCHITECTURE GRID" />
      </SectionCard>
    </div>
  );
}
