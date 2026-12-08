import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function OpengraphImage() {
  const icon = await readFile(join(process.cwd(), "public/brand/icon.svg"), "base64");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#111113",
          color: "#ededf0",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 44, fontWeight: 600 }}>
          <img src={`data:image/svg+xml;base64,${icon}`} width={88} height={88} alt="" />
          {site.name}
        </div>
        <div style={{ fontSize: 64, fontWeight: 600, lineHeight: 1.15 }}>
          {site.tagline}
        </div>
        <div style={{ fontSize: 28, color: "#a3a3ad" }}>
          A Mac app for running Claude Code and Codex in parallel.
        </div>
      </div>
    ),
    size,
  );
}
