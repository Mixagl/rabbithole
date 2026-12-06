import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-text text-white pt-20 pb-10 rounded-t-3xl mt-20 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-16">
          {/* Колонка 1: Лого и контакты */}
          <div className="flex flex-col">
            <Link
              href="/"
              className="font-manrope text-5xl md:text-6xl font-extrabold leading-none mb-8 hover:text-brand-sand transition-colors"
            >
              Rabbit Hole®
            </Link>
            <address className="not-italic text-white/60 text-sm mb-2 leading-relaxed">
              г. Владивосток, ул. Бородинская 14 стр. 3
            </address>
            <p className="text-white/60 text-sm mb-6">
              Просмотр по предварительному звонку
            </p>
            <a
              href="tel:+79990000000"
              className="text-white hover:text-brand-sand transition-colors font-medium text-lg w-fit"
            >
              +7 (924) 242 86 23
            </a>
          </div>

          {/* Колонка 2: Навигация */}
          <div>
            <h4 className="text-xs text-white/40 mb-6 uppercase tracking-wider font-semibold">
              Навигация
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="#space"
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  Пространство
                </Link>
              </li>
              <li>
                <Link
                  href="#rent"
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  Аренда
                </Link>
              </li>
              <li>
                <Link
                  href="#events"
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  День рождения
                </Link>
              </li>
              <li>
                <Link
                  href="#events"
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  Выпускной
                </Link>
              </li>
            </ul>
          </div>

          {/* Колонка 3: Соцсети и связь */}
          <div>
            <h4 className="text-xs text-white/40 mb-6 uppercase tracking-wider font-semibold">
              Связь
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://wa.me/79242428623"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white transition-colors text-sm flex items-center gap-2"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/krolik_holl_vl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white transition-colors text-sm flex items-center gap-2"
                >
                  Telegram
                </a>
              </li>
              <li>
                <a
                  href="https://2gis.ru/vladivostok/firm/70000001054575206?m=131.920327%2C43.164342%2F16"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white transition-colors text-sm flex items-center gap-2"
                >
                  2ГИС
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Нижняя полоса */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <div>
            © {new Date().getFullYear()} Rabbit Hole. Все права защищены.
          </div>
          <div className="flex gap-4">
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              Политика конфиденциальности
            </Link>
            <span>Сделано с любовью к праздникам</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
