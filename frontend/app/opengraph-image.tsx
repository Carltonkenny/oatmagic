import { ImageResponse } from "next/og";

export const alt = "OatMagic — Bulk oat milk for HoReCa, retail, and private label across India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#F6F2EA",
          padding: 80,
          fontFamily: "system-ui, sans-serif",
          color: "#0F1A14",
        }}
      >
        {/* Orange accent bar */}
        <div
          style={{
            width: 72,
            height: 8,
            background: "#FF5B1F",
            borderRadius: 4,
            marginBottom: 40,
          }}
        />

        {/* Wordmark */}
        <div
          style={{
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            display: "flex",
            marginBottom: 48,
          }}
        >
          OatMagic
          <span style={{ color: "#FF5B1F" }}>.</span>
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
            maxWidth: 900,
            marginBottom: 32,
          }}
        >
          Oat milk built for service.
        </div>

        {/* Subline */}
        <div
          style={{
            fontSize: 28,
            fontWeight: 400,
            lineHeight: 1.3,
            color: "#0F1A14",
            opacity: 0.75,
            maxWidth: 900,
          }}
        >
          Bulk formats, lab-tested specs, one supplier for HoReCa,
          retail, and private label across India.
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            marginTop: "auto",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            color: "#0F1A14",
            opacity: 0.6,
          }}
        >
          <span style={{ fontWeight: 600 }}>oatmagic.in</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span>+91 96632 51106</span>
        </div>
      </div>
    ),
    { ...size }
  );
}