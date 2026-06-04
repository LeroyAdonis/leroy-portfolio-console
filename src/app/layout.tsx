import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LERØY CONSOLE",
  description: "Leroy Adonis — Press Start to explore",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
