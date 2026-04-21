import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import { C } from "../../../theme";

const SLUG = "dt.lotus";

export default function LotusBlossom() {
  return (
    <ToolShell
      tag="Idear · Design Thinking"
      title="Lotus Blossom"
      subtitle="Brainstorming por 8 pétalos"
      intro="Pon el reto en el centro, identifica 8 dimensiones alrededor, y desarrolla cada una con 8 ideas. Pasa de 1 problema a 64 subideas en una sola sesión."
    >
      <Grid cols={2} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.tema`} label="Tema central" placeholder="¿Cuál es el reto?" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Card title="Centro · Tema" subtitle="Core theme" accent="yellow" style={{ marginBottom: 16 }}>
        <TextArea storageKey={`${SLUG}.core`} placeholder="Describe el reto en 1-2 líneas." rows={2} />
      </Card>

      <Card title="8 Pétalos — dimensiones / subtemas" subtitle="8 petals" style={{ marginBottom: 16 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gridTemplateRows: "auto auto auto",
            gap: 10,
            alignItems: "stretch",
          }}
        >
          {/* 3x3 grid — center is the theme, surrounding 8 are the petals */}
          {[0,1,2,3,4,5,6,7,8].map((i) => {
            if (i === 4) {
              return (
                <div key="center" style={{ background: C.yellow, color: "#1a1d20", borderRadius: 12, padding: 14, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, textAlign: "center" }}>
                  Tema central<br /><span style={{ fontSize: 11, fontWeight: 500 }}>(lo pones en el campo de arriba)</span>
                </div>
              );
            }
            const idx = i < 4 ? i : i - 1;
            return (
              <div key={i} style={{ background: C.inputBg, border: `1px solid ${C.borderFaint}`, borderRadius: 12, padding: 12 }}>
                <div style={{ color: C.yellow, fontWeight: 700, fontSize: 11, letterSpacing: "0.08em", marginBottom: 6 }}>
                  PÉTALO {idx + 1}
                </div>
                <TextArea storageKey={`${SLUG}.petal.${idx}`} placeholder="Dimensión / subtema" rows={4} />
              </div>
            );
          })}
        </div>
      </Card>

      <Card title="Expansión — 8 ideas por pétalo" subtitle="Ideas generated per petal">
        <Grid cols={2} gap={12}>
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} style={{ background: C.inputBg, border: `1px solid ${C.borderFaint}`, borderRadius: 10, padding: 12 }}>
              <div style={{ color: C.yellow, fontWeight: 700, fontSize: 11, letterSpacing: "0.08em", marginBottom: 6 }}>
                IDEAS DEL PÉTALO {i + 1}
              </div>
              <TextArea storageKey={`${SLUG}.ideas.${i}`} placeholder="8 ideas separadas por renglones" rows={6} />
            </div>
          ))}
        </Grid>
      </Card>
    </ToolShell>
  );
}
