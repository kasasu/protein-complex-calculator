import { ImageResponse } from "next/og";

/** OGP/Twitter共通の画像生成。ImageResponseの標準フォントは日本語を含まないため、英数字のみで構成する。 */
export function renderOgImage() {
  const chip = (label: string, bg: string) => (
    <div style={{ display: "flex", padding: "14px 34px", borderRadius: 16, background: bg, color: "#fff", fontSize: 44, fontWeight: 700 }}>{label}</div>
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center",
        padding: 80, background: "#14212b", color: "#f3f6f8" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 40 }}>
          {chip("A", "#0b7a75")}
          <div style={{ display: "flex", fontSize: 44, color: "#96a6b2" }}>:</div>
          {chip("B", "#b4325a")}
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>Protein Complex Calculator</div>
        <div style={{ display: "flex", fontSize: 36, color: "#c3d0d8", marginTop: 28 }}>
          Molar-ratio mixing: amounts and volumes for protein A + B
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#96a6b2", marginTop: 20 }}>Da / kDa · mg/mL · ug / pmol · free, runs in your browser</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
