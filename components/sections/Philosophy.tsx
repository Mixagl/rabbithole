export default function Philosophy() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-16 md:mb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        {/* Крупный текст слева */}
        <div className="font-manrope text-2xl sm:text-3xl md:text-4xl font-medium leading-snug">
          Мы верим, что лучшие праздники — это не просто декорации, а{" "}
          <span className="text-brand-muted">
            атмосфера, которую запоминают.
          </span>
        </div>

        {/* Описание справа */}
        <div>
          <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
            В Rabbit Hole мы создали место, где каждый момент становится важным.
            Сцена, где дети чувствуют себя звездами, уютные зоны для родителей и
            всё необходимое для идеального дня рождения. 150 м² пространства,
            где каждый найдёт своё место.
          </p>
        </div>
      </div>
    </section>
  );
}
