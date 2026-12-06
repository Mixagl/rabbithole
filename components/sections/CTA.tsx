"use client";

import { useState } from "react";

export default function CTA() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Здесь позже будет логика отправки в Telegram
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-16 md:mb-24">
      <div className="bg-brand-white rounded-3xl p-8 md:p-16 shadow-sm border border-black/5 relative overflow-hidden">
        {/* Декоративный фон */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-sand/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-accent/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
          {/* Левая часть: Текст */}
          <div>
            <h2 className="text-3xl md:text-5xl font-manrope font-extrabold mb-6 leading-tight">
              Проверим нужную дату?
            </h2>
            <p className="text-brand-muted text-base md:text-lg mb-8 max-w-md">
              Расскажите о вашем празднике, и мы подберём идеальное решение. Или
              сразу напишите нам в WhatsApp — ответим быстро.
            </p>

            <a
              href="https://wa.me/79990000000?text=Здравствуйте!%20Хочу%20узнать%20свободные%20даты%20в%20Кролик%20Холл"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-brand-accent text-white px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform"
            >
              {/* Иконка WhatsApp */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Написать в WhatsApp
            </a>
          </div>

          {/* Правая часть: Форма */}
          <div className="bg-brand-bg p-6 md:p-8 rounded-2xl border border-black/5">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-brand-accent/20 text-brand-accent rounded-full flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <h3 className="text-2xl font-manrope font-bold mb-2">
                  Заявка отправлена!
                </h3>
                <p className="text-brand-muted text-sm">
                  Мы свяжемся с вами в ближайшее время.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="text-xl font-manrope font-bold mb-2">
                  Оставить заявку
                </h3>

                <div>
                  <label className="block text-xs font-medium text-brand-muted mb-1">
                    Ваше имя
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-brand-white border border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors"
                    placeholder="Как к вам обращаться?"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-brand-muted mb-1">
                    Телефон
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full bg-brand-white border border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors"
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-brand-muted mb-1">
                    Дата праздника (примерно)
                  </label>
                  <input
                    type="date"
                    className="w-full bg-brand-white border border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors text-brand-muted"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 bg-brand-accent text-white w-full py-4 rounded-xl font-medium hover:bg-brand-accent/90 transition-colors"
                >
                  Отправить заявку
                </button>
                <p className="text-[10px] text-brand-muted text-center mt-2">
                  Нажимая кнопку, вы соглашаетесь с политикой
                  конфиденциальности.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
