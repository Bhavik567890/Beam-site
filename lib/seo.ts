import type { Metadata } from "next";

export const siteConfig = {
  name: "Digital Twin Studio",
  domain: "digitaltwinstudios.com",
  description:
    "Digital Twin Studio delivers BIM, CAD, and digital twin services for construction teams with a focus on beam coordination, MEP modeling, and clash-free handover.",
  ogImage:
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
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
};

export function getSiteUrl() {
  const url = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${siteConfig.domain}`;

  return url.replace(/\/$/, "");
}

type GeneratePageMetadataInput = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

export function generatePageMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image = siteConfig.ogImage,
  noIndex = false,
}: GeneratePageMetadataInput = {}): Metadata {
  const baseUrl = getSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${baseUrl}${normalizedPath}`;
  const pageTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} | BIM & Construction Digital Twins`;

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: pageTitle,
      template: `%s | ${siteConfig.name}`,
    },
    description,
    keywords: siteConfig.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: pageTitle,
      description,
      url,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "Construction coordination model",
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [image],
    },
    icons: {
      icon: "/company-logo.jpeg",
      shortcut: "/company-logo.jpeg",
      apple: "/company-logo.jpeg",
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
