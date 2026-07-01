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
  title: {
    default: "Hikmaz Family Essentials | Quality Baby, Maternity & Family Products",
    template: "%s | Hikmaz Family Essentials"
  },
  description: "Hikmaz Family Essentials is your one-stop shop for premium baby clothes, diapers, maternity products, and family essentials in Nigeria. Quality you can trust at affordable prices.",
  keywords: ["baby clothes Nigeria", "maternity products Lagos", "family essentials", "Hikmaz", "baby store Nigeria", "diapers", "children's fashion"],
  authors: [{ name: "Hikmaz Family Essentials" }],
  creator: "Hikmaz Family Essentials",
  publisher: "Hikmaz Family Essentials",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://hikmaz.com",
    siteName: "Hikmaz Family Essentials",
    title: "Hikmaz Family Essentials | Quality Family Products",
    description: "Premium baby, maternity, and family essentials at affordable prices in Nigeria.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hikmaz Family Essentials",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hikmaz Family Essentials",
    description: "Premium baby and family essentials in Nigeria.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
