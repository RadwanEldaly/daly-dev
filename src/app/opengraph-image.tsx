import { ImageResponse } from "next/og";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";
export const alt = "Daly Dev - Web & E-Commerce Solutions";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OGImage() {
  let logoDataUrl = "";
  try {
    const logoFilePath = path.join(process.cwd(), "public", "brand", "mark.png");
    if (fs.existsSync(logoFilePath)) {
      const fileBuffer = fs.readFileSync(logoFilePath);
      logoDataUrl = `data:image/png;base64,${fileBuffer.toString("base64")}`;
    }
  } catch (e) {
    console.error("Failed to read logo file for OG image", e);
  }

  let fontData: Buffer | null = null;
  try {
    const fontFilePath = path.join(
      process.cwd(),
      "src",
      "assets",
      "IBMPlexSansArabic-Bold.ttf"
    );
    if (fs.existsSync(fontFilePath)) {
      fontData = fs.readFileSync(fontFilePath);
    }
  } catch (e) {
    console.error("Failed to read font file for OG image", e);
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          fontFamily: fontData ? "IBM Plex Sans Arabic" : "sans-serif",
          padding: "60px 80px",
          direction: "rtl",
        }}
      >
        {/* Content Container */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            maxWidth: "1000px",
          }}
        >
          {/* Logo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "24px",
            }}
          >
            {logoDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoDataUrl}
                alt="Daly Dev"
                width={100}
                height={100}
                style={{
                  borderRadius: "24px",
                  border: "1px solid #262626",
                  backgroundColor: "#111111",
                  padding: "16px",
                  objectFit: "contain",
                }}
              />
            ) : (
              <div
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  border: "1px solid #262626",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ffffff",
                  fontSize: "32px",
                  fontWeight: "bold",
                  backgroundColor: "#141414",
                }}
              >
                DD
              </div>
            )}
          </div>

          {/* Brand Name */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "16px",
            }}
          >
            <span
              style={{
                fontSize: "52px",
                fontWeight: 800,
                color: "#ffffff",
                letterSpacing: "-0.02em",
              }}
            >
              Daly Dev
            </span>
          </div>

          {/* Tagline */}
          <div
            style={{
              fontSize: "32px",
              fontWeight: 700,
              color: "#a3a3a3",
              marginBottom: "32px",
              lineHeight: 1.4,
              textAlign: "center",
            }}
          >
            تطوير المواقع والمتاجر الإلكترونية والأنظمة المخصصة
          </div>

          {/* Badges */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                backgroundColor: "#141414",
                border: "1px solid #262626",
                padding: "8px 20px",
                borderRadius: "6px",
                color: "#a3a3a3",
                fontSize: "16px",
              }}
            >
              <span>دومين</span>
              <span dir="ltr">.online</span>
              <span>مجاني للسنة الأولى</span>
            </div>
            <div
              style={{
                backgroundColor: "#141414",
                border: "1px solid #262626",
                padding: "8px 20px",
                borderRadius: "6px",
                color: "#a3a3a3",
                fontSize: "16px",
              }}
            >
              ربط InstaPay & COD
            </div>
            <div
              style={{
                backgroundColor: "#141414",
                border: "1px solid #262626",
                padding: "8px 20px",
                borderRadius: "6px",
                color: "#a3a3a3",
                fontSize: "16px",
              }}
            >
              Next.js & Shopify
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fontData
        ? [
            {
              name: "IBM Plex Sans Arabic",
              data: fontData,
              style: "normal",
              weight: 700,
            },
          ]
        : undefined,
    }
  );
}
