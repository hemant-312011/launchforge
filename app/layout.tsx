import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "LaunchForge AI — Multi-Agent Product Studio",
  description:
    "Turn one product idea into a complete launch strategy with a team of specialized AI agents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
