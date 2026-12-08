import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const alt = "Udaya Chathuranga — Network engineering, connected systems & software";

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
          padding: "72px 84px",
          backgroundColor: "#131110",
          color: "#ede9e3",
          fontFamily: "sans-serif",
          border: "1px solid #262320",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.14em",
            color: "#8e887f",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 9999,
                backgroundColor: "#95b888",
              }}
            />
            <span>COLOMBO, SRI LANKA</span>
          </div>
          <span>UDAYACGAMAGE.DEV</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.04,
              color: "#f2eee9",
            }}
          >
            Udaya Chathuranga
          </div>
          <div
            style={{
              fontSize: 34,
              fontStyle: "italic",
              color: "#95b888",
              lineHeight: 1.35,
            }}
          >
            Network engineering, connected systems &amp; software.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 28,
            borderTop: "1px solid #262320",
            fontSize: 20,
            color: "#8e887f",
            letterSpacing: "0.06em",
          }}
        >
          <span>BICT (HONOURS) · USJ · AWS CERTIFIED CLOUD PRACTITIONER</span>
          <span style={{ color: "#ede9e3", fontWeight: 700 }}>
            udaya<span style={{ color: "#95b888" }}>.</span>
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
