import { ImageResponse } from "next/og";

export const alt = "Aynoria — sites, sistemas e produtos digitais construídos com cuidado";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
        <div style={{ color: "#80622d", fontSize: 24, fontWeight: 700 }}>AYNORIA / PRODUTOS DIGITAIS</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div style={{ maxWidth: 970, fontFamily: "Georgia", fontSize: 72, lineHeight: 1 }}>
            Ideias ganham forma quando tecnologia encontra direção.
          </div>
          <div style={{ color: "#3b352e", fontSize: 27 }}>
            Estratégia, UX/UI e engenharia para sites, sistemas e produtos digitais.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
