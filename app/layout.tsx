import type { Metadata } from "next";
import { Oswald, Space_Grotesk } from "next/font/google";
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

export const metadata: Metadata = {
  title: {
    default: "Digital Twin Studios | BIM & Construction Digital Twins",
    template: "%s | Digital Twin Studios",
  },
  description:
    "Digital Twin Studios delivers BIM, CAD, and digital twin services for construction teams with a focus on beam coordination, MEP modeling, and clash-free handover.",
  keywords: [
    "BIM services",
    "digital twin",
    "construction BIM",
    "MEP BIM",
    "clash coordination",
    "shop drawings",
    "Revit modeling",
    "scan to BIM",
  ],
  openGraph: {
    title: "Digital Twin Studios",
    description:
      "Precision BIM and digital twin services for construction teams.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Construction coordination model",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Twin Studios",
    description:
      "BIM, CAD, and digital twin services tailored for construction teams.",
    images: [
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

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
