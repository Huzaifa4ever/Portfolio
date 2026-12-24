import { ImageResponse } from "next/og";

/**
 * The card that appears when the link is pasted into LinkedIn, WhatsApp or
 * Slack. Without one those previews render as a bare URL, and the metadata
 * already declared `summary_large_image`, which promises an image.
 *
 * Generated rather than exported from a design tool so it cannot drift from
 * the name and the role on the page itself.
 */

export const runtime = "nodejs";
export const alt = "Huzaifa Abid, DevOps and Cloud Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#05030f",
          padding: "0 86px",
          position: "relative",
        }}
      >
        {/* the corner light, the one motif the site is built around */}
        <div
          style={{
            position: "absolute",
            right: -200,
            bottom: -260,
            width: 820,
            height: 700,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(124,95,214,0.55), rgba(124,95,214,0.10) 45%, rgba(5,3,15,0) 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: 6,
            background: "linear-gradient(90deg, #a855f7, #22d3ee)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#67e8f9",
            marginBottom: 26,
          }}
        >
          Available for work
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 92,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1,
            letterSpacing: -2,
          }}
        >
          Huzaifa Abid
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginTop: 26,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 56,
              height: 3,
              background: "linear-gradient(90deg, #a855f7, #22d3ee)",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 28,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "#c4b5fd",
            }}
          >
            DevOps &amp; Cloud Engineer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: "#9ca3af",
            marginTop: 46,
            maxWidth: 820,
            lineHeight: 1.35,
          }}
        >
          Your app online 24/7, costing you less every month.
        </div>
      </div>
    ),
    size
  );
}
