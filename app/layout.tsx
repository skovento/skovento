import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import "./scenes.css";
import "./glass.css";
import { site, title, description } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title,
  description,
  applicationName: "Skovento",
  appleWebApp: { capable: true, title: "Skovento", statusBarStyle: "default" },
  icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#edf0f3",
  width: "device-width",
  initialScale: 1,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
