import type { Metadata } from "next";
import { site } from "@/content/site";

type PageMetadata = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
};

const defaultSocialImage = "/opengraph-image";

export function absoluteUrl(path = "/") {
  const baseUrl = site.url.replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return `${baseUrl}${normalizedPath}`;
}

export function createMetadata({ title, description, path = "/", image, type = "website" }: PageMetadata): Metadata {
  const url = absoluteUrl(path);
  const socialImage = absoluteUrl(image ?? defaultSocialImage);
  const images = [
    {
      url: socialImage,
      width: 1200,
      height: 630,
      alt: `${title} — Aynoria`,
    },
  ];

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "pt_BR",
      type,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}
