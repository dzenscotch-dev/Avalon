import { CommandmentQuote } from "@/components/commandment-quote";
import { SectionCard } from "@/components/section-card";
import { VisualizerPlaceholder } from "@/components/visualizer-placeholder";
import Link from "next/link";

const routes = [
  { href: "/architecture", title: "Архитектура", description: "Карты систем, каркасы взаимодействий и интерфейсы энергий." },
  { href: "/commandments", title: "Заповеди", description: "Основные принципы, удерживающие лабораторию от хаоса." },
  { href: "/simulator", title: "Симулятор", description: "Песочница гипотез, быстрые итерации и гиперпараметры." },
  { href: "/research", title: "Исследования", description: "Треки экспериментов, отчеты и решения, подсвеченные акцентами." },
];

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="grid gap-8 lg:grid-cols-[1.6fr,1fr] items-start">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-400">Темная лаборатория</p>
          <h1 className="text-4xl font-display tracking-wide text-white">Avalon Simulation Lab</h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            Коллекция архитектур, принципов и симуляций, собранная для команд, которые хотят строить быстрее и
            проверять гипотезы на пределе.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {routes.map((route) => (
              <Link key={route.href} href={route.href} className="card-surface glow-ring p-4 hover:border-primary-500 transition-all">
                <h3 className="font-semibold text-primary-400">{route.title}</h3>
                <p className="text-sm text-gray-400">{route.description}</p>
              </Link>
            ))}
          </div>
        </div>
        <CommandmentQuote />
      </section>

      <SectionCard
        title="Визуализации в разработке"
        subtitle="3D каркасы и потоковые сцены появятся здесь. Пока — интерактивный маяк."
      >
        <VisualizerPlaceholder label="3D VISUAL CHANNEL" />
      </SectionCard>
    </div>
  );
}
