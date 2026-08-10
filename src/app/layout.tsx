import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Aynoria | Sites, sistemas e produtos digitais",
    template: "%s | Aynoria",
  },
  description:
    "Aynoria cria sites, sistemas e produtos digitais com identidade, estrategia e excelencia tecnica.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
