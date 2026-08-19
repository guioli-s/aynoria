import type { Metadata } from "next";
import "@/styles/globals.css";
import { createMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { MotionController } from "@/components/motion/MotionController";

const homeMetadata = createMetadata({
  title: "Aynoria | Sites, sistemas e produtos digitais",
  description:
    "Aynoria cria sites, sistemas e produtos digitais sob medida, unindo estratégia, UX/UI e engenharia para transformar necessidades reais em experiências claras.",
});

export const metadata: Metadata = {
  ...homeMetadata,
  metadataBase: new URL(site.url),
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <MotionController />
      </body>
    </html>
  );
}
