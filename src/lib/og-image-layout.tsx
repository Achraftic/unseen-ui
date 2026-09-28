import { BRAND_NAME, BRAND_INITIAL } from "./constants";
import { ImageResponse } from "next/og";
import React from "react";

export const ogImageSize = {
  width: 1200,
  height: 630,
};

export const ogImageContentType = "image/png";

export interface OgImageLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  cliCommand?: string;
  badges?: string[];
  metaItems?: string[];
}

export function OgImageLayout({
  badge,
  title,
  subtitle,
  cliCommand,
  badges = ["Next.js 16", "React 19", "Tailwind v4"],
  metaItems,
}: OgImageLayoutProps) {
  return (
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
        fontFamily:
          "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        boxSizing: "border-box",
      }}>
      {/* Top Header: Brand & Badge */}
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
            gap: "14px",
          }}>
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "10px",
              backgroundColor: "#FDFCF8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#101010",
              fontSize: "24px",
              fontWeight: "700",
            }}>
            {BRAND_INITIAL}
          </div>
          <span
            style={{
              fontSize: "26px",
              fontWeight: "600",
              letterSpacing: "-0.5px",
              color: "#FDFCF8",
            }}>
            {BRAND_NAME}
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
          {badge}
        </div>
      </div>

      {/* Center: Title & Subtitle */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
          maxWidth: "1000px",
        }}>
        <h1
          style={{
            fontSize: "56px",
            fontWeight: "600",
            lineHeight: 1.15,
            letterSpacing: "-1.5px",
            color: "#FDFCF8",
            margin: 0,
          }}>
          {title}
        </h1>
        <p
          style={{
            fontSize: "22px",
            lineHeight: 1.42,
            color: "#E3DBCC",
            opacity: 0.88,
            margin: 0,
            maxWidth: "920px",
          }}>
          {subtitle}
        </p>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          borderTop: metaItems ? "1px solid rgba(227, 219, 204, 0.15)" : "none",
          paddingTop: metaItems ? "28px" : "0px",
        }}>
        {metaItems ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "24px",
              fontSize: "16px",
              color: "#E3DBCC",
            }}>
            {metaItems.map((item, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span>·</span>}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </div>
        ) : cliCommand ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 24px",
              borderRadius: "12px",
              backgroundColor: "rgba(243, 240, 233, 0.06)",
              border: "1px solid rgba(227, 219, 204, 0.2)",
              fontFamily: "monospace",
              fontSize: "16px",
              color: "#FDFCF8",
            }}>
            <span style={{ color: "rgba(227, 219, 204, 0.6)", marginRight: "10px" }}>$</span>
            <span>{cliCommand}</span>
          </div>
        ) : null}

        {badges && badges.length > 0 && (
          <div
            style={{
              display: "flex",
              gap: "20px",
              fontSize: "15px",
              color: "#E3DBCC",
              opacity: 0.8,
            }}>
            {badges.map((b, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span>•</span>}
                <span>{b}</span>
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function createOgImageResponse(props: OgImageLayoutProps) {
  return new ImageResponse(<OgImageLayout {...props} />, {
    ...ogImageSize,
  });
}
