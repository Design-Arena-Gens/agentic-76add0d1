import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "你好 | 欢迎",
  description: "一个以中文问候为主题的互动页面"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hans">
      <body>{children}</body>
    </html>
  );
}
