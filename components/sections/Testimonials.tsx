export default function Testimonials() {
  const reviews = [
    {
      text: "Хотела вам сказать огромное спасибо за прекрасный праздник! Все остались довольны — сервисом, организацией, отзывчивостью, красивым пространством. Особенно мамочки оценили и уже приглянули вас для детсадовского выпускного 🥰",
      author: "Екатерина",
      date: "12.24",
      rating: 5,
    },
    {
      text: "Второй раз празднуем у вас день рождения и очень довольны выбором. Спасибо огромное! Дети в восторге от сцены и приставки, а мы от того, что всё продумано до мелочей.",
      author: "Анна",
      date: "11.24",
      rating: 5,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-16 md:mb-24">
      {/* Заголовок и рейтинг */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12 border-b border-black/10 pb-8">
        <div>
          <h2 className="text-3xl md:text-5xl font-manrope font-extrabold mb-4">
            Отзывы, которые греют душу
          </h2>
          <p className="text-brand-muted text-sm md:text-base max-w-xl">
            Нам доверяют более 400 праздников. Вот что говорят родители о
            времени, проведённом в Кролик Холле.
          </p>
        </div>

        {/* Блок с рейтингом */}
        <div className="flex items-center gap-4 bg-brand-white px-6 py-4 rounded-2xl shadow-sm border border-black/5">
          <div className="font-manrope text-4xl md:text-5xl font-extrabold text-brand-accent">
            4.9
          </div>
          <div className="flex flex-col">
            <div className="flex text-brand-accent text-lg">★★★★★</div>
            <div className="text-xs text-brand-muted">на основе 2ГИС</div>
          </div>
        </div>
      </div>

      {/* Сетка отзывов */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {reviews.map((review, i) => (
          <div
            key={i}
            className="bg-brand-white p-8 md:p-10 rounded-3xl shadow-sm border border-black/5 flex flex-col justify-between relative overflow-hidden group"
          >
            {/* Декоративная кавычка на фоне */}
            <div className="absolute top-4 right-6 text-8xl font-serif text-brand-sand/30 leading-none select-none">
              &rdquo;
            </div>

            <p className="text-brand-text text-base md:text-lg leading-relaxed mb-8 relative z-10 font-medium">
              «{review.text}»
            </p>

            <div className="flex items-center justify-between mt-auto relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-sand rounded-full flex items-center justify-center text-brand-text font-bold">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <div className="font-manrope font-bold text-sm">
                    {review.author}
                  </div>
                  <div className="text-xs text-brand-muted">
                    Мама выпускника
                  </div>
                </div>
              </div>
              <div className="text-xs text-brand-muted">{review.date}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
