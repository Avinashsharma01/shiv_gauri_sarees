import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#650F29",
          border: "3px solid #B78A46",
          color: "#FFF9F0",
          fontFamily: "Georgia, serif",
          fontSize: 23,
          fontWeight: 700,
          letterSpacing: "1px",
        }}
      >
        SGS
      </div>
    ),
    {
      ...size,
    }
  );
}
