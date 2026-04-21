import { C, BRAND } from "../theme";

export default function ToolShell({ title, subtitle, tag, intro, children, maxWidth = 1080 }) {
  return (
    <div style={{ minHeight: "100%", background: C.dark, padding: "28px 32px 48px" }}>
      <div style={{ maxWidth, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 22 }}>
          {tag && (
            <div
              style={{
                display: "inline-block",
                padding: "3px 10px",
                borderRadius: 999,
                background: C.yellowSoft,
                color: C.yellow,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              {tag}
            </div>
          )}
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(1.6rem, 3vw, 2.1rem)",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: C.white,
            }}
          >
            {title}
            {subtitle && (
              <span style={{ color: C.textDim, fontWeight: 500, fontSize: "0.55em", marginLeft: 10 }}>
                ({subtitle})
              </span>
            )}
          </h1>
          {intro && (
            <p style={{ margin: "8px 0 0", color: C.textMuted, fontSize: 13.5, lineHeight: 1.55, maxWidth: 760 }}>
              {intro}
            </p>
          )}
          <div style={{ height: 3, width: 54, background: C.yellow, marginTop: 14, borderRadius: 2 }} />
        </div>

        {children}

        {/* Footer */}
        <div
          style={{
            marginTop: 40,
            paddingTop: 16,
            borderTop: `1px solid ${C.borderFaint}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 11.5,
            color: C.textFaint,
          }}
        >
          <span style={{ color: C.textDim }}>
            <strong style={{ color: C.yellow, letterSpacing: "0.1em" }}>AXON</strong> · {BRAND.tagline}
          </span>
          <span>{BRAND.email}</span>
        </div>
      </div>
    </div>
  );
}
