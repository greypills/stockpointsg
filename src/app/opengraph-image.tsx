import { ImageResponse } from "next/og";

export const alt = "StockPoint — Free vending machine placement Singapore";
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
            "linear-gradient(160deg, #0b1f5c 0%, #1639a8 40%, #0e7f8f 100%)",
          color: "#f4fbff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 26,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: "#1ec8c8",
            marginBottom: 20,
          }}
        >
          Smart Vending · Singapore
        </div>
        <div
          style={{
            fontSize: 92,
            fontWeight: 800,
            letterSpacing: -2,
            lineHeight: 0.95,
          }}
        >
          STOCKPOINT
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 28,
            maxWidth: 780,
            color: "rgba(244,251,255,0.82)",
            lineHeight: 1.35,
          }}
        >
          Free-trial cashless snacks &amp; chilled drinks for host sites
        </div>
      </div>
    ),
    { ...size },
  );
}
