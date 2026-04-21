import { C } from "../theme";

export default function Card({ title, subtitle, children, accent = "yellow", style = {} }) {
  const accentColor = accent === "yellow" ? C.yellow : accent === "dim" ? C.gray : accent;
  return (
    <div
      style={{
        background: C.cardBg,
        border: `1px solid ${C.borderLight}`,
        borderRadius: 12,
        overflow: "hidden",
        ...style,
      }}
    >
      {title && (
        <div
          style={{
            background: accentColor,
            color: accent === "yellow" ? "#1a1d20" : C.white,
            padding: "10px 14px",
            fontWeight: 700,
            fontSize: 12,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <span>{title}</span>
          {subtitle && (
            <span style={{ fontSize: 10, opacity: 0.75, fontWeight: 600, letterSpacing: "0.05em" }}>{subtitle}</span>
          )}
        </div>
      )}
      <div style={{ padding: 16 }}>{children}</div>
    </div>
  );
}
