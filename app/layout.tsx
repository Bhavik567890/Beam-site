import type { Metadata } from "next";
import { Oswald, Space_Grotesk } from "next/font/google";
import { generatePageMetadata } from "@/lib/seo";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export function generateMetadata(): Metadata {
  return generatePageMetadata();
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${oswald.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
