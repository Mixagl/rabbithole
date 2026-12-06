import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full mt-4 md:mt-12 mb-10 md:mb-16">
      {/* Верхняя часть: заголовок и подзаголовок */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-6 md:mb-16">
        <h1 className="text-[clamp(2rem,9vw,8rem)] leading-[0.9] uppercase font-manrope font-extrabold tracking-tighter break-words">
          Пространство
          <br />
          для праздников
        </h1>

        <div className="w-full md:max-w-xs md:pb-4">
          <p className="text-brand-muted text-sm sm:text-base md:text-lg leading-relaxed">
            150 м², сцена, PS4 и фотозона. <br className="hidden sm:block" />
            Всё для идеального дня рождения, выпускного или Нового года во
            Владивостоке.
          </p>
        </div>
      </div>

      {/* Большое изображение */}
      <div className="w-full h-[40vh] sm:h-[50vh] md:h-[65vh] rounded-2xl md:rounded-3xl overflow-hidden relative group">
        {/* Фото */}
        <Image
          src="/images/hero.png" // Путь к твоему фото
          alt="Пространство Кролик Холл"
          fill
          priority // Загружаем сразу, так как это главный экран
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Затемнение снизу, чтобы белая плашка читалась */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"></div>

        {/* Плашка на фото */}
        <div className="absolute bottom-3 left-3 md:bottom-10 md:left-10 bg-white/20 backdrop-blur-md border border-white/30 text-white px-2.5 py-1 md:px-4 md:py-2 rounded-full text-[10px] md:text-sm font-medium">
          г. Владивосток · Бородинская 14 ст3
        </div>
      </div>
    </section>
  );
}
