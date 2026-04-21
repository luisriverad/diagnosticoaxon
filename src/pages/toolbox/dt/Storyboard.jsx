import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import { C } from "../../../theme";

const SLUG = "dt.storyboard";

export default function Storyboard() {
  return (
    <ToolShell
      tag="Prototipar · Design Thinking"
      title="Storyboard"
      subtitle="Guiar la mente del cliente a través del flujo"
      intro="Cuenta la historia del usuario con el SIE en 6 viñetas. Si no cabe en 6 pasos, el flujo aún no está listo."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.titulo`} label="Título del storyboard" />
        <TextInput storageKey={`${SLUG}.protagonista`} label="Protagonista" placeholder="CEO / Gerente / usuario" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Grid cols={3} gap={14}>
        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={i}
            style={{
              background: C.cardBg,
              border: `1px solid ${C.borderLight}`,
              borderRadius: 12,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                background: C.yellow,
                color: "#1a1d20",
                padding: "8px 12px",
                fontWeight: 800,
                fontSize: 11,
                letterSpacing: "0.1em",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>VIÑETA {i + 1}</span>
              <span>ESCENA</span>
            </div>
            <div style={{ padding: 12, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
              <div
                style={{
                  minHeight: 100,
                  background: C.inputBg,
                  border: `1px dashed ${C.border}`,
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: C.textFaint,
                  fontSize: 11,
                  fontStyle: "italic",
                }}
              >
                Aquí va el sketch visual
              </div>
              <TextArea storageKey={`${SLUG}.vinetas.${i}.accion`} label="Acción" rows={2} placeholder="¿Qué hace el protagonista?" />
              <TextArea storageKey={`${SLUG}.vinetas.${i}.dialogo`} label="Diálogo / pensamiento" rows={2} placeholder="Cita o emoción" />
            </div>
          </div>
        ))}
      </Grid>

      <Card title="Moraleja de la historia" subtitle="Story punchline" accent="yellow" style={{ marginTop: 14 }}>
        <TextArea storageKey={`${SLUG}.moraleja`} placeholder="¿Qué se llevó el CEO al cerrar la sesión?" rows={3} />
      </Card>
    </ToolShell>
  );
}
