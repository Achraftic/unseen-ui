import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "ShadowUI | Production-Ready shadcn/ui Blocks Registry";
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
          backgroundColor: "#101010",
          backgroundImage:
            "radial-gradient(circle at 15% 15%, rgba(227, 219, 204, 0.08) 0%, transparent 40%), radial-gradient(circle at 85% 85%, rgba(243, 240, 233, 0.05) 0%, transparent 50%)",
          color: "#FDFCF8",
          padding: "72px 80px",
          fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          boxSizing: "border-box",
        }}>
        {/* Top bar: Badge & Branding */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                backgroundColor: "#FDFCF8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#101010",
                fontSize: "22px",
                fontWeight: "700",
              }}>
              S
            </div>
            <span
              style={{
                fontSize: "28px",
                fontWeight: "600",
                letterSpacing: "-0.5px",
                color: "#FDFCF8",
              }}>
              ShadowUI
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid rgba(227, 219, 204, 0.25)",
              backgroundColor: "rgba(243, 240, 233, 0.08)",
              fontSize: "14px",
              fontWeight: "500",
              color: "#E3DBCC",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
            }}>
            shadcn/ui Block Registry
          </div>
        </div>

        {/* Center: Hero Statement */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}>
          <h1
            style={{
              fontSize: "58px",
              fontWeight: "600",
              lineHeight: 1.15,
              letterSpacing: "-1.5px",
              color: "#FDFCF8",
              margin: 0,
            }}>
            Production-Ready Blocks for Next.js & React
          </h1>
          <p
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#A39E93",
              margin: 0,
            }}>
            Clean, accessible UI components with live previews and one-command shadcn CLI installation.
          </p>
        </div>

        {/* Bottom bar: Metrics & CLI */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(227, 219, 204, 0.15)",
            paddingTop: "28px",
          }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "28px",
              fontSize: "16px",
              color: "#E3DBCC",
            }}>
            <span>40+ Component Blocks</span>
            <span>·</span>
            <span>17 Categories</span>
            <span>·</span>
            <span>React 19 & Next.js 16</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 16px",
              borderRadius: "8px",
              backgroundColor: "rgba(243, 240, 233, 0.06)",
              border: "1px solid rgba(227, 219, 204, 0.2)",
              fontFamily: "monospace",
              fontSize: "15px",
              color: "#FDFCF8",
            }}>
            npx shadcn add @shadow-ui/...
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
