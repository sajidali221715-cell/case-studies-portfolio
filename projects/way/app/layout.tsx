import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Only Way Mobile App Case Study",
  description:
    "A premium product case study for a real mobile application, covering product strategy, features, technology, outcomes, and future roadmap.",
  keywords: [
    "mobile app case study",
    "product case study",
    "Next.js portfolio",
    "software project",
    "mobile application"
  ],
  openGraph: {
    title: "Only Way Mobile App Case Study",
    description:
      "Professional single-page case study for a real mobile application.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
