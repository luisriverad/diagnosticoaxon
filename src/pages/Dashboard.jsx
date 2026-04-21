import { Link } from "react-router-dom";
import ToolShell from "../components/ToolShell";
import { C, BRAND } from "../theme";
import { MODELS, DT_STAGES, LEAN_TOOLS } from "../lib/nav";

function StatCard({ label, value, hint }) {
  return (
    <div
      style={{
        background: C.cardBg,
        border: `1px solid ${C.borderLight}`,
        borderRadius: 12,
        padding: "18px 20px",
      }}
    >
      <div style={{ color: C.textDim, fontSize: 10.5, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" }}>{label}</div>
      <div style={{ color: C.yellow, fontSize: 32, fontWeight: 900, marginTop: 6, letterSpacing: "-0.03em" }}>{value}</div>
      {hint && <div style={{ color: C.textFaint, fontSize: 11.5, marginTop: 2 }}>{hint}</div>}
    </div>
  );
}

function QuickLink({ to, title, hint }) {
  return (
    <Link
      to={to}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 14px",
        background: C.cardBg,
        border: `1px solid ${C.borderLight}`,
        borderRadius: 10,
        transition: "border-color 0.15s, background 0.15s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = C.yellow;
        e.currentTarget.style.background = "#2a2d31";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = C.borderLight;
        e.currentTarget.style.background = C.cardBg;
      }}
    >
      <div>
        <div style={{ color: C.white, fontWeight: 600, fontSize: 13 }}>{title}</div>
        {hint && <div style={{ color: C.textFaint, fontSize: 11, marginTop: 2 }}>{hint}</div>}
      </div>
      <span style={{ color: C.yellow, fontSize: 16, fontWeight: 700 }}>→</span>
    </Link>
  );
}

export default function Dashboard() {
  const dtToolCount = DT_STAGES.reduce((a, s) => a + s.tools.length, 0);
  return (
    <ToolShell
      tag="Paso 7 · Command Center"
      title="Bienvenido al cerebro de tu operación"
      subtitle="Home"
      intro={`"${BRAND.tagline}" — Esta plataforma es la herramienta diaria del Especialista en Management para diagnosticar, diseñar y validar el Sistema de Inteligencia Empresarial del cliente antes de pasarlo al equipo técnico.`}
      maxWidth={1180}
    >
      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        <StatCard label="Modelos" value={MODELS.length} hint="Pestañas de diagnóstico" />
        <StatCard label="Design Thinking" value={dtToolCount} hint="Herramientas de proceso" />
        <StatCard label="Lean-Kaizen" value={LEAN_TOOLS.length} hint="Herramientas de plantilla" />
        <StatCard label="Total Toolbox" value={dtToolCount + LEAN_TOOLS.length} hint="Plantillas activas" />
      </div>

      {/* Modelos */}
      <div style={{ marginBottom: 26 }}>
        <h2 style={{ color: C.white, fontSize: 16, fontWeight: 800, margin: "0 0 10px", letterSpacing: "-0.01em" }}>
          Diagnóstico — 6 modelos
          <span style={{ color: C.textDim, fontSize: 11.5, fontWeight: 500, marginLeft: 8 }}>
            Scale-up vs. Turnaround · método de 6 pasos
          </span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {MODELS.map((m) => (
            <QuickLink key={m.id} to={m.path} title={m.label} hint={m.en} />
          ))}
        </div>
      </div>

      {/* Design Thinking */}
      <div style={{ marginBottom: 26 }}>
        <h2 style={{ color: C.white, fontSize: 16, fontWeight: 800, margin: "0 0 10px", letterSpacing: "-0.01em" }}>
          Design Thinking
          <span style={{ color: C.textDim, fontSize: 11.5, fontWeight: 500, marginLeft: 8 }}>
            Guía maestra a nivel proceso
          </span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
          {DT_STAGES.map((stage) => (
            <div
              key={stage.id}
              style={{
                background: C.cardBg,
                border: `1px solid ${C.borderLight}`,
                borderRadius: 10,
                padding: 14,
              }}
            >
              <div
                style={{
                  color: C.yellow,
                  fontWeight: 800,
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  marginBottom: 8,
                }}
              >
                {stage.label}
              </div>
              {stage.tools.map((t) => (
                <Link
                  key={t.id}
                  to={t.path}
                  style={{
                    display: "block",
                    padding: "5px 0",
                    color: C.textSoft,
                    fontSize: 12.5,
                    borderBottom: `1px solid ${C.borderFaint}`,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = C.yellow)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = C.textSoft)}
                >
                  {t.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Lean */}
      <div>
        <h2 style={{ color: C.white, fontSize: 16, fontWeight: 800, margin: "0 0 10px", letterSpacing: "-0.01em" }}>
          Lean Kaizen
          <span style={{ color: C.textDim, fontSize: 11.5, fontWeight: 500, marginLeft: 8 }}>
            Herramientas de plantilla
          </span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
          {LEAN_TOOLS.map((t) => (
            <QuickLink key={t.id} to={t.path} title={t.label} hint={t.en} />
          ))}
        </div>
      </div>
    </ToolShell>
  );
}
