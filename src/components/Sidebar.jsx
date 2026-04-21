import { useState } from "react";
import { NavLink } from "react-router-dom";
import { C } from "../theme";
import { MODELS, DT_STAGES, LEAN_TOOLS } from "../lib/nav";
import Logo from "./Logo";

const SECTION_LABEL = {
  textTransform: "uppercase",
  letterSpacing: "0.14em",
  fontSize: 10,
  fontWeight: 700,
  color: C.textDim,
  padding: "18px 20px 8px",
};

function Item({ to, label, en, depth = 0, icon }) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: `9px 20px 9px ${20 + depth * 14}px`,
        fontSize: 13,
        color: isActive ? C.yellow : C.textSoft,
        background: isActive ? "rgba(244,200,40,0.09)" : "transparent",
        borderLeft: isActive ? `2px solid ${C.yellow}` : "2px solid transparent",
        fontWeight: isActive ? 600 : 500,
        transition: "all 0.15s",
        cursor: "pointer",
      })}
    >
      {icon && <span style={{ opacity: 0.7, display: "flex" }}>{icon}</span>}
      <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
        <span>{label}</span>
        {en && <span style={{ fontSize: 9.5, color: C.textFaint, fontWeight: 500 }}>{en}</span>}
      </span>
    </NavLink>
  );
}

function Group({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        style={{
          ...SECTION_LABEL,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <span>{title}</span>
        <span style={{ color: C.yellow, fontSize: 12, fontWeight: 700 }}>{open ? "−" : "+"}</span>
      </button>
      {open && <div style={{ paddingBottom: 6 }}>{children}</div>}
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside
      style={{
        width: 280,
        minWidth: 280,
        height: "100vh",
        background: C.charcoal,
        borderRight: `1px solid ${C.borderDivider}`,
        display: "flex",
        flexDirection: "column",
        position: "sticky",
        top: 0,
        overflowY: "auto",
      }}
    >
      <div style={{ padding: "22px 20px 18px", borderBottom: `1px solid ${C.borderDivider}` }}>
        <Logo />
      </div>

      <nav style={{ flex: 1, paddingBottom: 24 }}>
        <Item to="/" label="Dashboard" en="Paso 7 · Home" />

        <Group title="Modelos · Diagnóstico (6)">
          {MODELS.map((m) => (
            <Item key={m.id} to={m.path} label={m.label} en={m.en} />
          ))}
        </Group>

        <Group title="Toolbox · Design Thinking">
          {DT_STAGES.map((stage) => (
            <div key={stage.id}>
              <div
                style={{
                  padding: "10px 20px 4px",
                  fontSize: 10,
                  color: C.yellow,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                }}
              >
                {stage.label}
              </div>
              {stage.tools.map((t) => (
                <Item key={t.id} to={t.path} label={t.label} en={t.en} depth={1} />
              ))}
            </div>
          ))}
        </Group>

        <Group title="Toolbox · Lean Kaizen">
          {LEAN_TOOLS.map((t) => (
            <Item key={t.id} to={t.path} label={t.label} en={t.en} />
          ))}
        </Group>
      </nav>

      <div
        style={{
          padding: "14px 20px",
          borderTop: `1px solid ${C.borderDivider}`,
          fontSize: 10,
          color: C.textFaint,
          lineHeight: 1.5,
        }}
      >
        <div style={{ color: C.textDim, fontWeight: 600 }}>AXON · info@axonb2b.ai</div>
        <div>Paso 7 · Diagnóstico + Diseño</div>
      </div>
    </aside>
  );
}
