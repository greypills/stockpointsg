import { ImageResponse } from "next/og";

export const alt = "StockPoint — Smart Vending · Singapore";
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
          justifyContent: "flex-end",
          padding: 72,
          background:
            "linear-gradient(165deg, #06221e 0%, #0a3d37 45%, #123f48 100%)",
          color: "#edf7f3",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#9fe8d6",
            marginBottom: 24,
          }}
        >
          Smart Vending · Singapore
        </div>
        <div
          style={{
            fontSize: 96,
            fontWeight: 800,
            letterSpacing: -2,
            lineHeight: 0.95,
          }}
        >
          STOCKPOINT
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 30,
            maxWidth: 780,
            color: "rgba(237,247,243,0.8)",
            lineHeight: 1.35,
          }}
        >
          Curated snacks &amp; chilled drinks for Singapore hosts
        </div>
      </div>
    ),
    { ...size },
  );
}
