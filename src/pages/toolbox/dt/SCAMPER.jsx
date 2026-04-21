import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import { C } from "../../../theme";

const SLUG = "dt.scamper";

const OPS = [
  { k: "S", key: "substitute", label: "Substituir",     en: "Substitute",  hint: "¿Qué podemos cambiar por otra cosa?" },
  { k: "C", key: "combine",    label: "Combinar",       en: "Combine",     hint: "¿Qué podemos fusionar?" },
  { k: "A", key: "adapt",      label: "Adaptar",        en: "Adapt",       hint: "¿Qué podemos ajustar o copiar de otro lado?" },
  { k: "M", key: "modify",     label: "Modificar",      en: "Modify",      hint: "¿Qué podemos magnificar o minimizar?" },
  { k: "P", key: "putToUse",   label: "Poner otro uso", en: "Put to use",  hint: "¿Cómo podemos usar esto de otra forma?" },
  { k: "E", key: "eliminate",  label: "Eliminar",       en: "Eliminate",   hint: "¿Qué podemos quitar sin romper el sistema?" },
  { k: "R", key: "reverse",    label: "Reorganizar",    en: "Reverse",     hint: "¿Qué podemos invertir o reordenar?" },
];

export default function SCAMPER() {
  return (
    <ToolShell
      tag="Idear · Design Thinking"
      title="SCAMPER"
      subtitle="Pensar diferente · siete operadores creativos"
      intro="Aplica los 7 gatillos de innovación al reto central. Ideal para romper el 'así se ha hecho siempre' y generar variaciones antes de prototipar."
    >
      <Grid cols={2} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.reto`} label="Reto / Objeto de análisis" placeholder="¿Qué estamos mejorando? ej. proceso de cobranza" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {OPS.map((op) => (
          <div key={op.key} style={{ display: "flex", gap: 0, background: C.cardBg, border: `1px solid ${C.borderLight}`, borderRadius: 12, overflow: "hidden" }}>
            <div
              style={{
                background: C.yellow,
                color: "#1a1d20",
                width: 80,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                fontSize: 32,
              }}
            >
              {op.k}
            </div>
            <div style={{ flex: 1, padding: 14 }}>
              <div style={{ color: C.white, fontWeight: 700, fontSize: 14 }}>
                {op.label} <span style={{ color: C.textDim, fontWeight: 500, fontSize: 11.5 }}>({op.en})</span>
              </div>
              <div style={{ color: C.textFaint, fontSize: 11, marginBottom: 8, fontStyle: "italic" }}>{op.hint}</div>
              <TextArea storageKey={`${SLUG}.${op.key}`} placeholder="Ideas generadas..." rows={3} />
            </div>
          </div>
        ))}
      </div>

      <Card title="Top 3 ideas elegidas para prototipar" subtitle="Selected ideas" accent="yellow" style={{ marginTop: 14 }}>
        <TextArea storageKey={`${SLUG}.top`} placeholder="Las 3 con mayor impacto / viabilidad." rows={4} />
      </Card>
    </ToolShell>
  );
}
