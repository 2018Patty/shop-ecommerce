import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import "./globals.css";

// next/font จะดาวน์โหลดฟอนต์ตอน build แล้วเสิร์ฟจากเว็บเราเอง
// (ไม่ต้องใส่ <link> ไปที่ fonts.googleapis.com)
const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin", "thai"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Online Shop",
  description: "ร้านค้าออนไลน์สำหรับวิชา Web Programming",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${googleSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">{children}</body>
    </html>
  );
}
