import { ImageResponse } from "next/og";

export const alt = "Shiv Gauri Sarees | Digital Showroom Concept";

export const size = {
  width: 1200,
  height: 630,
};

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
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #380816 0%, #650F29 60%, #420B1C 100%)",
          padding: "56px 68px",
          color: "#FFF9F0",
          border: "14px solid #FFF9F0",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(183, 138, 70, 0.45)",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "62px",
                height: "62px",
                border: "2px solid #B78A46",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Georgia, serif",
                fontSize: "22px",
                fontWeight: 700,
                color: "#E4C58D",
              }}
            >
              SGS
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "14px",
                  letterSpacing: "4px",
                  color: "#D5B278",
                  textTransform: "uppercase",
                }}
              >
                SURAT • GUJARAT
              </span>
              <span
                style={{
                  fontFamily: "Georgia, serif",
                  fontSize: "30px",
                  fontWeight: 600,
                }}
              >
                Shiv Gauri Sarees
              </span>
            </div>
          </div>

          <div
            style={{
              border: "1px solid #B78A46",
              padding: "8px 16px",
              fontSize: "13px",
              letterSpacing: "2px",
              color: "#E4C58D",
              textTransform: "uppercase",
            }}
          >
            Digital Showroom Concept
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "880px" }}>
          <span
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "64px",
              lineHeight: 1.08,
              fontWeight: 600,
              color: "#FFF9F0",
            }}
          >
            Elegance Woven Into Every Thread.
          </span>
          <span
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#F3E8D7",
            }}
          >
            Explore a premium wholesale saree catalogue and a simpler way to prepare product enquiries.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(183, 138, 70, 0.35)",
            paddingTop: "20px",
            fontSize: "16px",
            color: "#D5B278",
          }}
        >
          <span>Banarasi Silk • Kanjivaram • Designer Organza • Bridal • Cotton</span>
          <span style={{ color: "#F3E8D7", opacity: 0.85 }}>
            Concept by ApnaFoundry
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
