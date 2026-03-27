import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FitHub - Тарифы",
  description: "Выбери подходящий для себя тариф",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="bg-bg-page text-white antialiased">{children}</body>
    </html>
  );
}
