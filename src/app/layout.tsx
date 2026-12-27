import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "دانشنامهٔ فناوری NFC | امیرعلی محمدی",
  description:
    "راهنمای جامع و تصویری فناوری ارتباط میدان نزدیک (NFC)؛ از اصول فنی و استانداردها تا پرداخت بی‌تماس، امنیت و آینده — نگارش امیرعلی محمدی",
  authors: [{ name: "Amir Ali Mohammadi" }],
  keywords: ["NFC", "فناوری NFC", "ارتباط میدان نزدیک", "پرداخت بی‌تماس", "RFID", "دانشنامه"],
};

export const viewport: Viewport = {
  themeColor: "#050a18",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
