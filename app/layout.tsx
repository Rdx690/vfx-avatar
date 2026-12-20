import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VFX AVATAR — by SOURAJITVFX",
  description: "VFX AVATAR by SOURAJITVFX — a cinematic scroll journey through Pandora. Unofficial fan project.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
