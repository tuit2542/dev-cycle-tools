import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import FloatingChat from "@/components/FloatingChat";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "FullCycleDev | AI-Powered Coding Assistant",
  description: "Generate production-ready Jest and Playwright tests in seconds using AI.",
};

import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${outfit.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-white dark:bg-zinc-950 flex font-sans text-zinc-900 dark:text-zinc-100">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
            <Header />
            <div className="flex-1 overflow-auto bg-zinc-50/30 dark:bg-zinc-900/10">
              {children}
            </div>
          </div>
          <FloatingChat />
        </ThemeProvider>
      </body>
    </html>
  );
}
