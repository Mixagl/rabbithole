import Image from "next/image";

export default function Packages() {
  const packages = [
    {
      title: "Пакет «Праздник»",
      price: "21 000 ₽",
      image: "/images/prazdnik.jpg",
      features: [
        "3 часа в Кролик Холле",
        "Аниматор 1 час",
        "Сервировка детского стола",
      ],
    },
    {
      title: "Пакет «Большой праздник»",
      price: "29 000 ₽",
      image: "/images/bolshoy-prazdnik.jpg",
      features: [
        "3 часа + 30 мин на подготовку",
        "Фотограф 1 час",
        "15 шаров для фотобудки",
      ],
    },
    {
      title: "Пакет «Вечеринка»",
      price: "34 000 ₽",
      image: "/images/vecherinka.jpg",
      features: [
        "3 часа аренды",
        "Фотозона и заставка",
        "Караоке, PS4 и проектор",
      ],
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-16 md:mb-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-12">
        <h2 className="text-3xl md:text-5xl font-manrope font-extrabold">
          Готовые решения
        </h2>
        <p className="text-brand-muted text-sm md:text-base md:max-w-md">
          Выберите готовый пакет или соберите свой. Всё включено — от аниматора
          до сервировки.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {packages.map((pkg, i) => (
          <div
            key={i}
            className="bg-brand-white rounded-3xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col"
          >
            {/* Картинка пакета */}
            <div className="relative h-64 w-full bg-brand-sand overflow-hidden">
              {/* Когда положишь картинки в public/images, раскомментируй это: */}
              {/* <Image 
                 src={pkg.image} 
                 alt={pkg.title} 
                 fill 
                 className="object-cover group-hover:scale-105 transition-transform duration-500" 
               /> */}

              {/* Заглушка, пока нет картинок */}
              <div className="absolute inset-0 flex items-center justify-center text-brand-text/50 font-medium bg-brand-sand">
                Фото пакета
              </div>
            </div>

            <div className="p-6 md:p-8 flex flex-col flex-grow">
              <h3 className="text-xl md:text-2xl font-manrope font-bold mb-2">
                {pkg.title}
              </h3>
              <p className="text-brand-accent font-extrabold text-2xl md:text-3xl mb-6">
                {pkg.price}
              </p>

              <ul className="space-y-3 text-sm text-brand-muted mt-auto">
                {pkg.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <span className="text-brand-accent font-bold">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
