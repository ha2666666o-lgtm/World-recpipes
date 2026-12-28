import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "مذاقات العالم | موسوعة الوصفات",
  description: "اكتشف وصفات ومطابخ العالم وتعلم بدائل المكونات وطرق التحضير."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}