import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/Header";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Footer } from "@/components/Footer";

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
        "h-full font-sans antialiased scroll-smooth",
        inter.variable,
        jetbrainsMono.variable
      )}
      suppressHydrationWarning
    >
      <body className="layout-portfolio transition-colors duration-300">
         <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
          >
        <Header/>
        <main className="md:space-y-40 space-y-30">{children}</main>
        <Footer/>
        </ThemeProvider>
      </body>
    </html>
  );
}