import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luis Rios Vanegas | Orquestador de IA",
  description:
    "Portafolio profesional de Luis Rios Vanegas — Orquestador de IA, arquitecto de soluciones inteligentes y desarrollador full-stack.",
  keywords: [
    "Luis Rios Vanegas",
    "Orquestador de IA",
    "Desarrollador Full-Stack",
    "Portafolio",
    "Inteligencia Artificial",
  ],
  authors: [{ name: "Luis Rios Vanegas" }],
  openGraph: {
    title: "Luis Rios Vanegas | Orquestador de IA",
    description:
      "Arquitecto de soluciones inteligentes. Explora mi universo digital.",
    type: "website",
    locale: "es_CO",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-cyber-bg text-cyber-text antialiased">
        {children}
      </body>
    </html>
  );
}
