import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Кролик Холл | Пространство для праздников во Владивостоке",
  description:
    "Идеальное место для дня рождения, выпускного и Нового года. 150 м², сцена, PS4, фотозона. Владивосток, Бородинская 14 ст3.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${inter.variable} ${manrope.variable}`}>
      <body className="antialiased min-h-screen flex flex-col bg-brand-bg">
        <Header />

        {/* Обертка для контента: центрирует всё внутри */}
        <main className="flex-grow w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
            {children}
          </div>
        </main>

        <Footer />
      </body>
    </html>
  );
}
