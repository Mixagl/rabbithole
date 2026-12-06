import CTA from "@/components/sections/CTA";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ArendaPage() {
  const prices = [
    { title: "Будний день", price: "4 000 ₽", unit: "в час", note: "Пн–Чт" },
    { title: "Выходной день", price: "4 500 ₽", unit: "в час", note: "Пт–Вс" },
    {
      title: "Праздничные дни",
      price: "5 000 ₽",
      unit: "в час",
      note: "По календарю",
    },
  ];

  const features = [
    "Пространство 150 м²",
    "Сцена с профессиональным светом",
    "Игровая зона с горкой и сухим бассейном",
    "Приставка PS4",
    "Проектор и караоке",
    "Кухня (чайник, микроволновка, холодильник)",
    "Фуршетная зона (до 20 взрослых + 14 детей)",
    "Отдельный санузел с пеленальным столиком",
  ];

  return (
    <div className="w-full pt-10 pb-16">
      {/* Хлебные крошки / Назад */}
      <Link
        href="/"
        className="text-sm text-brand-muted hover:text-brand-accent transition-colors mb-8 flex gap-2 items-center"
      >
        <ArrowLeft width={20} /> На главную
      </Link>

      {/* Заголовок */}
      <div className="mb-16">
        <h1 className="text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] uppercase font-manrope font-extrabold tracking-tighter mb-6">
          Аренда зала
        </h1>
        <p className="text-brand-muted text-base md:text-lg max-w-2xl">
          Всё пространство 150 м² только для вашей компании. Идеально для дней
          рождения, семейных праздников и встреч с друзьями.
        </p>
      </div>

      {/* Цены */}
      <section className="mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {prices.map((p, i) => (
            <div
              key={i}
              className="bg-brand-white rounded-3xl p-8 border border-black/5 hover:-translate-y-1 transition-transform"
            >
              <div className="text-sm text-brand-muted mb-2">{p.note}</div>
              <h3 className="text-xl font-manrope font-bold mb-6">{p.title}</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-manrope font-extrabold text-brand-accent">
                  {p.price}
                </span>
                <span className="text-sm text-brand-muted">{p.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Что входит */}
      <section className="mb-20">
        <h2 className="text-3xl md:text-4xl font-manrope font-extrabold mb-8">
          Что входит в аренду
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <div
              key={i}
              className="flex items-start gap-3 bg-brand-white p-4 rounded-2xl border border-black/5"
            >
              <span className="text-brand-accent font-bold mt-0.5">✓</span>
              <span className="text-sm text-brand-text">{feature}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-manrope font-extrabold mb-8">
          Частые вопросы
        </h2>
        <div className="space-y-4">
          <div className="bg-brand-white p-6 rounded-2xl border border-black/5">
            <h4 className="font-manrope font-bold mb-2">
              Можно ли принести свой торт и еду?
            </h4>
            <p className="text-sm text-brand-muted">
              Да, вы можете принести свой торт, напитки и любую еду. У нас есть
              холодильник, микроволновка и посуда.
            </p>
          </div>
          <div className="bg-brand-white p-6 rounded-2xl border border-black/5">
            <h4 className="font-manrope font-bold mb-2">
              Сколько человек вмещает зал?
            </h4>
            <p className="text-sm text-brand-muted">
              Фуршетная зона рассчитана на 20 взрослых и 14 детей. Для активных
              игр пространства тоже достаточно.
            </p>
          </div>
          <div className="bg-brand-white p-6 rounded-2xl border border-black/5">
            <h4 className="font-manrope font-bold mb-2">
              Как посмотреть пространство?
            </h4>
            <p className="text-sm text-brand-muted">
              Просмотр возможен по предварительному звонку. Парковка
              супермаркета «Реми» находится прямо напротив входа.
            </p>
          </div>
        </div>
      </section>

      {/* Переиспользуем CTA */}
      <CTA />
    </div>
  );
}
