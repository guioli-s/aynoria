import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description:
      "Sites, sistemas e produtos digitais com estratégia, UX/UI e engenharia.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f3ec",
    theme_color: "#12100d",
    lang: "pt-BR",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
