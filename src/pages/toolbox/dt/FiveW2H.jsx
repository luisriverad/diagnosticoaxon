import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import { C } from "../../../theme";

const SLUG = "dt.5w2h";

const FIELDS = [
  { key: "what",  letter: "W", label: "What",      es: "¿Qué?",      hint: "Qué es lo que se va a hacer" },
  { key: "why",   letter: "W", label: "Why",       es: "¿Por qué?",  hint: "Por qué es necesario" },
  { key: "who",   letter: "W", label: "Who",       es: "¿Quién?",    hint: "Quién es responsable" },
  { key: "when",  letter: "W", label: "When",      es: "¿Cuándo?",   hint: "Fecha / plazo / frecuencia" },
  { key: "where", letter: "W", label: "Where",     es: "¿Dónde?",    hint: "Lugar / área / sistema" },
  { key: "how",   letter: "H", label: "How",       es: "¿Cómo?",     hint: "Método / proceso / pasos" },
  { key: "hmuch", letter: "H", label: "How much",  es: "¿Cuánto?",   hint: "Costo / recursos / alcance" },
];

export default function FiveW2H() {
  return (
    <ToolShell
      tag="Definir · Design Thinking"
      title="5W 2H"
      subtitle="Sistema de plan de trabajo"
      intro="Siete preguntas para bajar cualquier iniciativa a algo ejecutable. Ideal para estructurar requests al equipo interno y a Gabriel Newman."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.proyecto`} label="Iniciativa" placeholder="Nombre de la iniciativa" />
        <TextInput storageKey={`${SLUG}.cliente`} label="Cliente" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {FIELDS.map((f) => (
          <div key={f.key} style={{ display: "flex", gap: 0, background: C.cardBg, border: `1px solid ${C.borderLight}`, borderRadius: 12, overflow: "hidden" }}>
            <div
              style={{
                background: C.yellow,
                color: "#1a1d20",
                width: 72,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                fontSize: 22,
              }}
            >
              {f.letter}
              <span style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: "0.12em", marginTop: 2 }}>{f.label}</span>
            </div>
            <div style={{ flex: 1, padding: 14 }}>
              <div style={{ color: C.white, fontWeight: 700, fontSize: 14 }}>
                {f.es} <span style={{ color: C.textDim, fontWeight: 500, fontSize: 11.5 }}>({f.label})</span>
              </div>
              <div style={{ color: C.textFaint, fontSize: 11, marginBottom: 8 }}>{f.hint}</div>
              <TextArea storageKey={`${SLUG}.${f.key}`} placeholder="..." rows={2} />
            </div>
          </div>
        ))}
      </div>

      <Card title="Siguiente paso concreto" subtitle="Next step" accent="yellow" style={{ marginTop: 14 }}>
        <TextArea storageKey={`${SLUG}.next`} placeholder="¿Cuál es la acción #1 después de este 5W2H?" rows={3} />
      </Card>
    </ToolShell>
  );
}
