import type { Metadata } from "next";
import { Dela_Gothic_One, Zen_Maru_Gothic } from "next/font/google";
import "./globals.css";

const display = Dela_Gothic_One({ weight: "400", preload: false, variable: "--font-display", display: "swap" });
const body = Zen_Maru_Gothic({ weight: ["400", "700", "900"], preload: false, variable: "--font-body", display: "swap" });

// SEO: タイトルと説明文はここで変更できます
export const metadata: Metadata = {
  title: "UDHR for KIDS｜すべての子どもに、人権を。",
  description: "世界人権宣言30条を絵本で伝える学生主体のプロジェクト。Human Rights for Every Child.",
  icons: { icon: "/images/udhr_logo_2.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
