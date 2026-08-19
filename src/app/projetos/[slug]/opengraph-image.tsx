import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getPublishedProject } from "@/content/projects";

export const alt = "Estudo de caso da presença digital da Aynoria";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getPublishedProject(slug);

  if (!project) {
    notFound();
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f7f3ec",
          color: "#12100d",
          padding: "68px 76px",
          border: "18px solid #e8dfd2",
        }}
      >
        <div style={{ color: "#80622d", fontSize: 24, fontWeight: 700 }}>AYNORIA / PROJETO</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontFamily: "Georgia", fontSize: 76, lineHeight: 1 }}>{project.title}</div>
          <div style={{ color: "#3b352e", fontSize: 28 }}>{project.category}</div>
        </div>
      </div>
    ),
    size,
  );
}
