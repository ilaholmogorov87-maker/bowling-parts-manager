
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bowling Parts Manager",
  description: "Учёт запчастей и обслуживания боулинг-центра",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
