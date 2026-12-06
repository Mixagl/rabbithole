"use client";

import { Check, MessageCircle } from "lucide-react";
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
    <section className="w-full mb-16 md:mb-24" id="contacts">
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
              href="https://wa.me/79242428623?text=Здравствуйте!%20Хочу%20узнать%20свободные%20даты%20в%20Кролик%20Холл"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-brand-accent text-white px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform"
            >
              {/* Иконка WhatsApp */}
              <MessageCircle className="w-5 h-5" />
              Написать в WhatsApp
            </a>
          </div>

          {/* Правая часть: Форма */}
          <div className="bg-brand-bg p-6 md:p-8 rounded-2xl border border-black/5">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-brand-accent/20 text-brand-accent rounded-full flex items-center justify-center mb-4">
                  <Check className="w-8 h-8" />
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
