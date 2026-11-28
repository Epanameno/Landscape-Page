import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "raíz. — Rutas para volver a lo esencial",
  description: "Descubre senderos, volcanes y rincones naturales de El Salvador con raíz.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="footer-inner">
            <Link className="brand footer-brand" href="/">
              <span className="brand-mark" aria-hidden="true">R</span>
              <span>raíz<span className="brand-period">.</span></span>
            </Link>
            <p>Hecho para perderse un poquito y encontrarse mucho.</p>
            <span className="footer-note">El Salvador · 13°41&apos; N</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
