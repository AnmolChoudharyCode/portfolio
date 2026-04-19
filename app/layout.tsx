import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anmol Choudhary",
  description: "Product Manager Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen antialiased" style={{ backgroundColor: "#2a2a2a", color: "#fff" }}>
        {children}
      </body>
    </html>
  );
}
