import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jahanzaib Ali - Laravel & React Developer",
  description: "Experienced Laravel Developer with 2+ years of expertise in building scalable web applications. Passionate about clean code, modern technologies, and delivering exceptional user experiences.",
  keywords: ["laravel developer", "react developer", "php", "web developer", "full stack", "portfolio"],
  authors: [{ name: "Jahanzaib Ali" }],
  openGraph: {
    title: "Jahanzaib Ali - Laravel & React Developer",
    description: "Experienced Laravel Developer with 2+ years of expertise in building scalable web applications",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <ThemeProvider
          defaultTheme="system"
          storageKey="portfolio-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
