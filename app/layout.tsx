import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { Inter, Space_Grotesk, Orbitron } from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const brandFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-black text-white" style={inter.style}>
        <div style={{ position: "relative", zIndex: 10 }}>
          <Navbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
