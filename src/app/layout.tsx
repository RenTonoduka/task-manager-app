import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "タスク管理",
  description: "シンプルなタスク管理アプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${geistSans.variable} antialiased`}>
        <div className="min-h-screen bg-gray-50">
          <header className="bg-white border-b border-gray-200">
            <div className="max-w-3xl mx-auto px-4 py-4">
              <a href="/" className="text-lg font-bold text-gray-900">
                タスク管理
              </a>
            </div>
          </header>
          <main className="max-w-3xl mx-auto px-4 py-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
