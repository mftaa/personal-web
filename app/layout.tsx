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
  title: "Miftachussurur — Portfolio",
  description:
    "Portfolio of Miftachussurur, an Undergraduate Computer Engineering Technology Student passionate about full-stack web and mobile development, AI, and IoT.",
  openGraph: {
    title: "Miftachussurur — Portfolio",
    description:
      "Undergraduate Computer Engineering Technology Student focused on full-stack web, mobile development, AI, and IoT.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Miftachussurur — Portfolio",
    description:
      "Undergraduate Computer Engineering Technology Student focused on full-stack web, mobile development, AI, and IoT.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-950 text-zinc-50 selection:bg-sky-500/30`}
      >
        {children}
      </body>
    </html>
  );
}
