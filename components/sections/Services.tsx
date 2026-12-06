export default function Services() {
  const services = [
    {
      title: "Аренда зала",
      price: "от 4 000 ₽ / час",
      description: "Пространство 150 м² для вашего мероприятия",
    },
    {
      title: "День рождения",
      price: "под ключ",
      description: "Организация праздника от идеи до воплощения",
    },
    {
      title: "Выпускной 2026",
      price: "узнать стоимость",
      description: "Яркое завершение учебного года",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-16 md:mb-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {services.map((service, i) => (
          <div
            key={i}
            className="bg-brand-white rounded-2xl md:rounded-3xl p-6 md:p-10 flex flex-col justify-between min-h-[220px] md:min-h-[280px] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-black/5 cursor-pointer group"
          >
            <div>
              <h3 className="text-xl md:text-2xl font-manrope font-bold mb-2 md:mb-4 group-hover:text-brand-accent transition-colors">
                {service.title}
              </h3>
              <p className="text-brand-muted text-xs md:text-sm leading-relaxed">
                {service.description}
              </p>
            </div>

            <div className="text-xs md:text-sm text-brand-muted mt-6 md:mt-auto">
              {service.price.includes("₽") ? (
                <>
                  от{" "}
                  <strong className="text-brand-text text-base md:text-lg font-manrope">
                    {service.price.replace("от ", "")}
                  </strong>
                </>
              ) : (
                <span className="font-medium text-brand-text">
                  {service.price}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
