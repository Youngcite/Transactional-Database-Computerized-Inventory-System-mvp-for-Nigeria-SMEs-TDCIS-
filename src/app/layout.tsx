import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Oyebamiji Azeez Adekunle | Network Reliability & AI Automation Engineer",
  description: "Personal portfolio of Oyebamiji Azeez Adekunle - Network Reliability Engineer, Network Surveillance Analyst, AI Automation Consultant, and Software Developer based in Lagos, Nigeria.",
  keywords: [
    "Oyebamiji Azeez Adekunle",
    "Network Reliability Engineer",
    "Network Surveillance Analyst",
    "AI Automation Consultant",
    "Software Developer",
    "Lagos, Nigeria",
    "IHS Towers",
    "n8n automation",
    "youngcite.dev",
  ],
  authors: [{ name: "Oyebamiji Azeez Adekunle", url: "https://youngcite.dev" }],
  robots: "index, follow",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
