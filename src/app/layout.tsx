import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AISO Portal – AI for Sovereignty",
  description: "Master 100% Data Control with 1/10 the AI Cost. Co-founded by TPIsoftware and Phison.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
