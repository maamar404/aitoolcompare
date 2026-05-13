import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Use the Node.js runtime so we can read local font files with fs/promises.
// Edge runtime in Next.js 16 + Turbopack has known font-fetching bugs.
export const runtime = "nodejs";

const WIDTH = 1200;
const HEIGHT = 630;

// Design tokens — must match globals.css (hex, not CSS vars; Satori can't read CSS vars)
const COLORS = {
  bg: "#FFFFFF",
  bgSubtle: "#F8F8F7",
  bgMuted: "#F1F1EF",
  border: "#E5E5E1",
  text: "#1A1A19",
  textMuted: "#5A5A56",
  textSubtle: "#8A8A85",
  accent: "#0F766E",
  accentBg: "#ECFDF5",
  accentText: "#064E3B",
};

const TYPE_LABELS: Record<string, string> = {
  review: "Review",
  comparison: "Comparison",
  pillar: "Best AI Tools",
  blog: "Blog",
};

const TYPE_ACCENT: Record<string, string> = {
  review: COLORS.accent,
  comparison: "#1D4ED8",
  pillar: "#15803D",
  blog: "#B45309",
};

// Satori only supports ttf / otf / woff (NOT woff2). The .ttf files in
// public/fonts/ are the source of truth for OG image rendering.
async function loadInterFont(weight: 400 | 700): Promise<ArrayBuffer> {
  const filename = weight === 700 ? "Inter-Bold.ttf" : "Inter-Regular.ttf";
  const buf = await readFile(join(process.cwd(), "public", "fonts", filename));
  // Return a fresh ArrayBuffer slice so we hand Satori a plain ArrayBuffer
  // (not a SharedArrayBuffer / Node Buffer view).
  return buf.buffer.slice(
    buf.byteOffset,
    buf.byteOffset + buf.byteLength,
  ) as ArrayBuffer;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const title = searchParams.get("title") ?? "AiToolCompare";
  const subtitle = searchParams.get("subtitle") ?? "";
  const type = searchParams.get("type") ?? "blog";

  const typeLabel = TYPE_LABELS[type] ?? "Article";
  const accentColor = TYPE_ACCENT[type] ?? COLORS.accent;

  // Truncate long titles so they don't overflow the layout
  const displayTitle = title.length > 70 ? title.slice(0, 67) + "…" : title;
  const displaySubtitle =
    subtitle.length > 100 ? subtitle.slice(0, 97) + "…" : subtitle;

  let interRegular: ArrayBuffer | null = null;
  let interBold: ArrayBuffer | null = null;
  try {
    [interRegular, interBold] = await Promise.all([
      loadInterFont(400),
      loadInterFont(700),
    ]);
  } catch (err) {
    // If font loading fails (e.g. in CI / offline), fall back to the
    // bundled default font that ships with @vercel/og.
    console.error("[/api/og] Failed to load Inter font files:", err);
    interRegular = null;
    interBold = null;
  }

  const fontOptions =
    interRegular && interBold
      ? [
          { name: "Inter", data: interRegular, weight: 400 as const },
          { name: "Inter", data: interBold, weight: 700 as const },
        ]
      : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: WIDTH,
          height: HEIGHT,
          display: "flex",
          flexDirection: "column",
          backgroundColor: COLORS.bg,
          fontFamily: "Inter, sans-serif",
          position: "relative",
        }}
      >
        {/* Top accent bar */}
        <div
          style={{
            width: "100%",
            height: 8,
            backgroundColor: accentColor,
          }}
        />

        {/* Main content area */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "60px 80px",
          }}
        >
          {/* Type badge */}
          <div
            style={{
              display: "flex",
              marginBottom: 24,
            }}
          >
            <div
              style={{
                backgroundColor: COLORS.accentBg,
                color: accentColor,
                fontSize: 18,
                fontWeight: 700,
                padding: "6px 16px",
                borderRadius: 8,
                border: `1px solid ${accentColor}`,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              {typeLabel}
            </div>
          </div>

          {/* Title */}
          <div
            style={{
              fontSize: displayTitle.length > 45 ? 52 : 64,
              fontWeight: 700,
              color: COLORS.text,
              lineHeight: 1.15,
              marginBottom: displaySubtitle ? 20 : 0,
              letterSpacing: "-0.02em",
            }}
          >
            {displayTitle}
          </div>

          {/* Subtitle */}
          {displaySubtitle && (
            <div
              style={{
                fontSize: 26,
                fontWeight: 400,
                color: COLORS.textMuted,
                lineHeight: 1.5,
              }}
            >
              {displaySubtitle}
            </div>
          )}
        </div>

        {/* Footer bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 80px",
            borderTop: `1px solid ${COLORS.border}`,
            backgroundColor: COLORS.bgSubtle,
          }}
        >
          {/* Site name */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            {/* Logo mark */}
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                backgroundColor: accentColor,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              A
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: COLORS.text,
              }}
            >
              AiToolCompare
            </div>
          </div>

          <div
            style={{
              fontSize: 18,
              color: COLORS.textSubtle,
            }}
          >
            Independent AI Tool Reviews
          </div>
        </div>
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      ...(fontOptions ? { fonts: fontOptions } : {}),
    },
  );
}
