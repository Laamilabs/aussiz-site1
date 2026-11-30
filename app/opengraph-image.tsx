import { ImageResponse } from "next/og";

export const alt = "Aussiz Education and Training — IELTS test centre and language training in Eldoret";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px 72px",
          borderTop: "16px solid #E97304",
          backgroundColor: "#003347",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ color: "#E97304", fontSize: 30, fontWeight: 700 }}>
          Aussiz Education &amp; Training Ltd
        </div>
        <div style={{ maxWidth: 900, fontSize: 72, fontWeight: 700, lineHeight: 1.08 }}>
          IELTS test centre and language training
        </div>
        <div style={{ color: "#CBD5E1", fontSize: 28 }}>
          Eldoret, Kenya · British Council IELTS examinations
        </div>
      </div>
    ),
    size,
  );
}
