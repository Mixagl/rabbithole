"use client";

import { useState, useRef, useEffect } from "react";

export default function Gallery() {
  const images = [
    { src: "/images/gallery-1.jpg", alt: "Сцена в Кролик Холл" },
    { src: "/images/gallery-2.jpg", alt: "Игровая зона с горкой" },
    { src: "/images/gallery-3.jpg", alt: "Выпускной в Кролик Холл" },
    { src: "/images/gallery-4.jpg", alt: "Фотозона" },
    { src: "/images/gallery-5.jpg", alt: "Праздничный стол" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) nextSlide();
    if (distance < -50) prevSlide();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    // 1. Секция строго в сетке (max-w-7xl, px-4 sm:px-6)
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-16 md:mb-24">
      {/* 2. Заголовок и описание — как в других секциях */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-12">
        <h2 className="text-3xl md:text-5xl font-manrope font-extrabold">
          Загляните внутрь
        </h2>
        <p className="text-brand-muted text-sm md:text-base md:max-w-md">
          Пространство, где каждая деталь продумана для вашего праздника.
        </p>
      </div>

      {/* 3. Обертка слайдера: w-full, relative, overflow-hidden, фиксированная высота */}
      <div className="relative group w-full rounded-3xl overflow-hidden bg-brand-sand h-[40vh] sm:h-[50vh] md:h-[65vh]">
        {/* Лента слайдов */}
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {images.map((img, index) => (
            <div key={index} className="w-full h-full shrink-0 relative">
              {/* Заглушка (потом заменишь на Image) */}
              <div className="absolute inset-0 flex items-center justify-center text-brand-text/50 font-medium bg-brand-sand/50">
                Фото {index + 1}: {img.alt}
              </div>
            </div>
          ))}
        </div>

        {/* Кнопки (десктоп) */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-4 -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-brand-text hover:bg-white transition-colors opacity-0 group-hover:opacity-100 hidden md:flex shadow-lg z-10"
          aria-label="Предыдущее фото"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-4 -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-brand-text hover:bg-white transition-colors opacity-0 group-hover:opacity-100 hidden md:flex shadow-lg z-10"
          aria-label="Следующее фото"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>

        {/* Точки */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-white w-6"
                  : "bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Перейти к фото ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
