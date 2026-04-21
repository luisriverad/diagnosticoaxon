import { C } from "../theme";

export default function Logo({ size = 32, showText = true }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        <rect width="100" height="100" rx={size * 0.18} fill={C.charcoal} stroke={C.yellow} strokeWidth="2" />
        <path d="M22 76 L50 22 L78 76" stroke={C.yellow} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="33" y1="56" x2="67" y2="56" stroke={C.yellow} strokeWidth="7" strokeLinecap="round" />
      </svg>
      {showText && (
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
          <span style={{ color: C.white, fontSize: 18, fontWeight: 900, letterSpacing: "0.14em" }}>AXON</span>
          <span style={{ color: C.yellow, fontSize: 9.5, fontWeight: 600, letterSpacing: "0.18em", marginTop: 2 }}>COMMAND CENTER</span>
        </div>
      )}
    </div>
  );
}
