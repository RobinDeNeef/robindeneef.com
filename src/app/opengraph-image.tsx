import { ImageResponse } from "next/og";
import { SITENAME } from "@/lib/constants";

export const dynamic = "force-static";

export const alt = SITENAME;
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
          justifyContent: "center",
          padding: 72,
          background: "#faf9f2",
          color: "#25382e",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 56,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            maxWidth: 900,
          }}
        >
          {SITENAME}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 28,
            color: "#546459",
            fontFamily: "Arial, sans-serif",
            maxWidth: 800,
            lineHeight: 1.4,
          }}
        >
          Building technology at the intersection of marketing, data and AI.
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 8,
            background: "#294637",
          }}
        />
      </div>
    ),
    { ...size }
  );
}