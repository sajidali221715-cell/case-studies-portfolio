import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { Navbar } from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cricdope",
  description: "Responsive cricket scores, predictions, commentary, shorts, and premium insights.",
  metadataBase: new URL("https://cricdope.example.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#EDEDED] text-[#11121A]">
        <div className="min-h-screen bg-[#EDEDED] bg-[radial-gradient(circle_at_12%_10%,rgba(106,0,255,0.12),transparent_26%),radial-gradient(circle_at_88%_22%,rgba(255,46,99,0.12),transparent_24%),repeating-linear-gradient(135deg,rgba(26,0,51,0.055)_0_1px,transparent_1px_16px)]">
          <Navbar />
          <main className="min-h-screen w-full md:min-h-[calc(100vh-80px)]">
            {children}
          </main>
          <MobileBottomNav />
        </div>
      </body>
    </html>
  );
}
