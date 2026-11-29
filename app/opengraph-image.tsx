import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = site.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#1F4D3A",
          color: "#FBF8F3",
        }}
      >
        <div style={{ fontSize: 36, color: "#E8A33D", marginBottom: 24 }}>
          {`${site.city}, ${site.state}`}
        </div>
        <div style={{ fontSize: 80, fontWeight: 700, marginBottom: 32 }}>{site.name}</div>
        <div style={{ fontSize: 40, opacity: 0.9 }}>{site.hero.headline}</div>
      </div>
    ),
    size,
  );
}
