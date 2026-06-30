import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeoCell ERP",
  description: "Sistema de gestión para servicio técnico y venta de accesorios.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
