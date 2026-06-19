import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const satoshi = localFont({
  src: "./fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VecinOS — El sistema operativo de tu edificio",
  description:
    "Los vecinos reportan, la IA clasifica y cotiza, y el administrador resuelve todo desde un solo panel. Gratis para vecinos.",
  openGraph: {
    title: "VecinOS — El sistema operativo de tu edificio",
    description:
      "Comunidad, conexión y cuidado en una sola app. Gratis para vecinos, suscripción para administradores.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={satoshi.variable}>
      <body>{children}</body>
    </html>
  );
}
