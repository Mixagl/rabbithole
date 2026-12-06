"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Единый массив ссылок, чтобы не дублировать код для десктопа и мобилки
  const navLinks = [
    { label: "Галерея", href: "#gallery" },
    { label: "Пакеты", href: "#packages" },
    { label: "Отзывы", href: "#testimonials" },
    { label: "Аренда", href: "/arenda" },
    { label: "Контакты", href: "#contacts" },
  ];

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
            {navLinks.map((link) =>
              link.href.startsWith("/") ? (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-brand-text transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-brand-text transition-colors"
                >
                  {link.label}
                </a>
              ),
            )}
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
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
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
          {navLinks.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.label}
                href={link.href}
                onClick={toggleMenu}
                className="hover:text-brand-accent transition-colors"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                onClick={toggleMenu}
                className="hover:text-brand-accent transition-colors"
              >
                {link.label}
              </a>
            ),
          )}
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
