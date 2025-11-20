export type Commandment = {
  id: number;
  text: string;
  source: string;
};

export const commandments: Commandment[] = [
  {
    id: 1,
    text: "Системы должны быть прозрачны для тех, кто их создает.",
    source: "Архив Avalon",
  },
  {
    id: 2,
    text: "Каждая симуляция обязана предлагать обратную связь в пользу реальности.",
    source: "Свод принципов",
  },
  {
    id: 3,
    text: "Энергия команды растет, когда идеи сталкиваются, а не гасятся.",
    source: "Манифест поля",
  },
  {
    id: 4,
    text: "Мы не выбираем тьму, но используем ее, чтобы увидеть контраст.",
    source: "Наблюдения черты",
  },
  {
    id: 5,
    text: "Каждый артефакт обязан иметь цель, даже если он пока лишь прототип.",
    source: "Лабораторные тезисы",
  },
];

export function pickRandomCommandment(length: number) {
  return Math.floor(Math.random() * length);
}
