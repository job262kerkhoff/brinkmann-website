import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#120e0a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "serif",
            fontWeight: 700,
            fontSize: 22,
            color: "#c9a84c",
            lineHeight: 1,
            letterSpacing: "-0.5px",
          }}
        >
          B
        </span>
      </div>
    ),
    { ...size }
  );
}
