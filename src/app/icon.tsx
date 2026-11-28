import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: the clay "PY" blob. */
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
          borderRadius: "46% 54% 50% 50% / 52% 46% 54% 48%",
          background: "radial-gradient(circle at 30% 25%, #FFE2D6 0%, #F28B6B 55%, #C9694E 100%)",
          color: "#4A3426",
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: -1,
        }}
      >
        PY
      </div>
    ),
    size,
  );
}
