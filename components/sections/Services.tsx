// components/Packages.tsx
import Image from "next/image";

export default function Packages() {
  const packages = [
    {
      title: "Пакет «Праздник»",
      price: "21 000 ₽",
      image: "/images/prazdnik.jpg", // Сюда положишь афишу
      features: ["3 часа аренды", "Аниматор 1 час", "Сервировка стола"],
    },
    {
      title: "Пакет «Большой праздник»",
      price: "29 000 ₽",
      image: "/images/bolshoy-prazdnik.jpg",
      features: ["3 часа аренды", "Фотограф 1 час", "15 шаров"],
    },
    {
      title: "Пакет «Вечеринка»",
      price: "34 000 ₽",
      image: "/images/vecherinka.jpg",
      features: ["3 часа аренды", "Фотозона", "Караоке и PS4"],
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-16 md:mb-24">
      <h2 className="text-3xl md:text-5xl font-manrope font-extrabold mb-8 md:mb-12">
        Готовые пакеты
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {packages.map((pkg, i) => (
          <div
            key={i}
            className="bg-brand-white rounded-3xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300 shadow-sm hover:shadow-xl"
          >
            {/* Картинка пакета */}
            <div className="relative h-64 w-full bg-brand-sand">
              {/* <Image src={pkg.image} alt={pkg.title} fill className="object-cover" /> */}
              <div className="absolute inset-0 flex items-center justify-center text-brand-muted">
                Фото пакета
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-manrope font-bold mb-2">
                {pkg.title}
              </h3>
              <p className="text-brand-accent font-bold text-2xl mb-4">
                {pkg.price}
              </p>
              <ul className="space-y-2 text-sm text-brand-muted">
                {pkg.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-2">
                    <span className="text-brand-accent">✓</span> {feature}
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
