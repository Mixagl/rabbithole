export default function TrustBar() {
  const stats = [
    { number: "4+", label: "года с вами" },
    { number: "400+", label: "праздников" },
    { number: "4.9", label: "рейтинг 2ГИС" },
    { number: "150", label: "м² пространства" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 border-b border-black/10 mb-10 md:mb-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4 md:gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="flex flex-col">
            <span className="font-manrope text-4xl md:text-5xl font-extrabold leading-none mb-1 md:mb-2">
              {stat.number}
            </span>
            <span className="text-xs md:text-sm text-brand-muted">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
