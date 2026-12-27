import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const previewSize = { width: 1200, height: 630 };

// Image rendering can't read our CSS variables, so these repeat the tokens in app/globals.css
const colors = {
  background: "#080808",
  foreground: "#fafafa",
  muted: "#a3a3a3",
  lime: "#c7f250",
};

// The image renderer can't use next/font, so it reads its own copies of Geist
const loadFonts = () =>
  Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Geist-400.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Geist-800.ttf")),
  ]);

type PreviewImageProps = { label: string; title: string; accent?: string; text: string };

/** The picture shown when someone shares a link to the site. */
export async function previewImage({ label, title, accent, text }: PreviewImageProps) {
  const [regular, extraBold] = await loadFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          fontFamily: "Geist",
          color: colors.foreground,
          backgroundColor: colors.background,
          backgroundImage:
            "radial-gradient(circle at 85% 30%, rgba(199, 242, 80, 0.2), rgba(199, 242, 80, 0) 55%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 28 }}>
          <div
            style={{
              width: 18,
              height: 18,
              marginRight: 16,
              borderRadius: 9,
              backgroundColor: colors.lime,
            }}
          />
          {label}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{ fontSize: 112, fontWeight: 800, lineHeight: 1.05, letterSpacing: -5 }}
          >
            {title}
          </div>
          {accent && (
            <div
              style={{
                fontSize: 112,
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: -5,
                color: colors.lime,
              }}
            >
              {accent}
            </div>
          )}
          <div
            style={{
              marginTop: 32,
              maxWidth: 960,
              fontSize: 32,
              lineHeight: 1.4,
              color: colors.muted,
            }}
          >
            {text}
          </div>
        </div>
      </div>
    ),
    {
      ...previewSize,
      fonts: [
        { name: "Geist", data: regular, weight: 400 },
        { name: "Geist", data: extraBold, weight: 800 },
      ],
    },
  );
}
