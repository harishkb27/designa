import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Designa - AI Architecture Diagram Generator",
  description: "Turn plain English into professional architecture diagrams using AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
