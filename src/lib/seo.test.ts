import { describe, expect, it } from "vitest";
import { absoluteUrl, createMetadata } from "./seo";

describe("SEO metadata", () => {
  it("normalizes internal paths against the configured site URL", () => {
    expect(absoluteUrl("/projetos")).toBe("http://localhost:3000/projetos");
    expect(absoluteUrl("contato")).toBe("http://localhost:3000/contato");
  });

  it("creates canonical and social metadata with a default image", () => {
    const metadata = createMetadata({
      title: "Serviços | Aynoria",
      description: "Sites, sistemas e produtos digitais.",
      path: "/servicos",
    });

    expect(metadata.alternates).toEqual({ canonical: "http://localhost:3000/servicos" });
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      url: "http://localhost:3000/servicos",
      images: [{ width: 1200, height: 630 }],
    });
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
  });

  it("allows project pages to identify themselves as articles", () => {
    const metadata = createMetadata({
      title: "Projeto | Aynoria",
      description: "Um estudo de caso.",
      path: "/projetos/projeto",
      image: "/projetos/projeto/opengraph-image",
      type: "article",
    });

    expect(metadata.openGraph).toMatchObject({
      type: "article",
      images: [{ url: "http://localhost:3000/projetos/projeto/opengraph-image" }],
    });
  });
});
