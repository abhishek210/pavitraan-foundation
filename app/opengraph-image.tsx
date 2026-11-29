import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/data/site";

export const alt = site.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public", "logo-256.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "70px",
          background: "linear-gradient(135deg, #1F4D3A 0%, #0F2A1F 100%)",
          color: "#FBF8F3",
        }}
      >
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={logoSrc} width={300} height={300} style={{ borderRadius: 150, marginRight: 60 }} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 30, color: "#E8A33D", marginBottom: 18 }}>{`${site.city}, ${site.state}`}</div>
          <div style={{ fontSize: 68, fontWeight: 700, marginBottom: 24, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 34, opacity: 0.88, lineHeight: 1.3 }}>{site.hero.headline}</div>
        </div>
      </div>
    ),
    size,
  );
}
