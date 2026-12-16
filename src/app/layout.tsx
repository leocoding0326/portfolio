import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/home/header/Header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Leo | Full-stack developer",
  description:
    "Full-stack developer building web apps with Next.js, TypeScript and Postgres.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full font-sans antialiased",
        inter.variable,
        jetbrainsMono.variable
      )}
    >
      <body className="flex min-h-full flex-col">
        <Header/>
        {children}
      </body>
    </html>
  );
}