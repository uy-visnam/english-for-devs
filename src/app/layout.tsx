import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { LevelNav } from "@/components/level-nav";
import { SettingsMenu } from "@/components/settings-menu";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Tiếng Anh cho Dev",
  description: "Luyện nói tiếng Anh trong các tình huống công việc dành cho lập trình viên Việt Nam.",
  appleWebApp: { capable: true, title: "English Dev", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4f46e5",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-indigo-700 focus:px-4 focus:py-2 focus:text-white"
        >
          Bỏ qua điều hướng
        </a>
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col md:flex-row">
          <aside className="sticky top-0 z-30 border-b border-slate-200 bg-white md:static md:w-64 md:shrink-0 md:border-b-0 md:border-r">
            <div className="relative px-4 pt-3 md:sticky md:top-0 md:px-5 md:pt-6">
              <div className="flex items-center justify-between gap-2">
                <Link href="/" className="block whitespace-nowrap text-lg font-semibold text-indigo-700">
                  Tiếng Anh cho Dev
                </Link>
                <SettingsMenu />
              </div>
              <LevelNav />
            </div>
          </aside>
          <main id="main-content" className="min-w-0 flex-1 px-4 py-6 md:px-10 md:py-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
