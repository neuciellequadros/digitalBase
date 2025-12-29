import "./globals.css";
import Navbar from "@/components/Navbar";
import SmokeBackground from "@/components/LiquidBackground";
import { Inter, Space_Grotesk, Orbitron } from "next/font/google";
import LiquidBackground from "@/components/LiquidBackground";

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
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body className="bg-black">
        <LiquidBackground />
        <div style={{ position: "relative", zIndex: 10 }}>
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}
