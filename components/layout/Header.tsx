"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <header className="w-full bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-8 flex justify-between items-center">
          <Link
            href="/"
            className="font-manrope font-extrabold text-xl md:text-2xl uppercase tracking-widest z-50"
          >
            Rabbit Hole®
          </Link>

          {/* Десктопная навигация */}
          <nav className="hidden md:flex gap-8 text-sm font-medium text-brand-muted">
            <Link
              href="#space"
              className="hover:text-brand-text transition-colors"
            >
              Пространство
            </Link>
            <Link
              href="#rent"
              className="hover:text-brand-text transition-colors"
            >
              Аренда
            </Link>
            <Link
              href="#events"
              className="hover:text-brand-text transition-colors"
            >
              Праздники
            </Link>
            <Link
              href="#contacts"
              className="hover:text-brand-text transition-colors"
            >
              Контакты
            </Link>
          </nav>

          {/* Кнопка десктоп */}
          <a
            href="https://wa.me/79990000000"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex bg-brand-accent text-white px-6 py-3 rounded-full text-sm font-medium hover:scale-105 transition-transform"
          >
            Проверить дату
          </a>

          {/* Бургер для мобильных */}
          <button
            onClick={toggleMenu}
            className="md:hidden z-50 p-2 text-brand-text"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              // Иконка крестика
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
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              // Иконка бургера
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
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Мобильное меню (оверлей) */}
      <div
        className={`fixed inset-0 bg-brand-bg z-40 flex flex-col justify-center items-center transition-transform duration-300 md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col gap-8 text-2xl font-manrope font-bold text-center">
          <Link
            href="#space"
            onClick={toggleMenu}
            className="hover:text-brand-accent transition-colors"
          >
            Пространство
          </Link>
          <Link
            href="#rent"
            onClick={toggleMenu}
            className="hover:text-brand-accent transition-colors"
          >
            Аренда
          </Link>
          <Link
            href="#events"
            onClick={toggleMenu}
            className="hover:text-brand-accent transition-colors"
          >
            Праздники
          </Link>
          <Link
            href="#contacts"
            onClick={toggleMenu}
            className="hover:text-brand-accent transition-colors"
          >
            Контакты
          </Link>
        </nav>

        <a
          href="https://wa.me/79990000000"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 bg-brand-accent text-white px-8 py-4 rounded-full text-lg font-medium"
        >
          Проверить дату
        </a>
      </div>
    </>
  );
}
