import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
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
  title: "Arrenda Já — Gestão de Arrendamentos",
  description:
    "Plataforma que conecta proprietários e inquilinos. Encontre ou publique imóveis e faça arrendamentos de forma simples.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col antialiased`}
      >
        {/* <Header /> */}
        <main className="flex-1 bg-white">{children}</main>
        {/* <Footer /> */}
      </body>
    </html>
  );
}
