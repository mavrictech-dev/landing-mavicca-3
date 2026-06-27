import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MAVICCA | Consultoría ambiental",
  description:
    "Landing page para consultoría ambiental, gestión sostenible, auditorías, monitoreo y cumplimiento normativo.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
