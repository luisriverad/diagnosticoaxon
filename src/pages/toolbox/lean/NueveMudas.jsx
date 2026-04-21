import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import { C } from "../../../theme";

const SLUG = "lean.9-mudas";

const MUDAS = [
  { key: "sobreproduccion", label: "Sobreproducción",     en: "Overproduction",   hint: "Hacer más de lo que se necesita o antes de lo que se necesita." },
  { key: "espera",          label: "Espera",              en: "Waiting",          hint: "Personas o procesos esperando información, insumos, aprobaciones." },
  { key: "transporte",      label: "Transporte",          en: "Transport",        hint: "Movimiento innecesario de materiales, documentos o datos." },
  { key: "exceso",          label: "Exceso de proceso",   en: "Over-processing",  hint: "Pasos o aprobaciones que no agregan valor." },
  { key: "inventario",      label: "Inventario",          en: "Inventory",        hint: "Stock, backlog, tickets acumulados sin procesar." },
  { key: "movimiento",      label: "Movimiento",          en: "Motion",           hint: "Movimiento innecesario de personas (físico o digital)." },
  { key: "defectos",        label: "Defectos",            en: "Defects",          hint: "Errores que requieren corrección, retrabajo, devolución." },
  { key: "talento",         label: "Talento desaprovechado",en: "Unused talent",  hint: "Gente usada por debajo de su capacidad o criterio." },
  { key: "comunicacion",    label: "Comunicación excesiva",en: "Excess comms",    hint: "Chats, cc en mails, juntas innecesarias que agotan al equipo." },
];

export default function NueveMudas() {
  return (
    <ToolShell
      tag="Lean-Kaizen"
      title="9 Mudas"
      subtitle="Inventario de desperdicios (incluye exceso de comunicación)"
      intro="Las 7 mudas clásicas + talento desaprovechado + exceso de comunicación (chats, cc en mails, juntas sin dueño). Mapa maestro de dónde se pierde energía en la empresa."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.cliente`} label="Cliente" />
        <TextInput storageKey={`${SLUG}.area`} label="Área" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
        {MUDAS.map((m, i) => (
          <div key={m.key} style={{ background: C.cardBg, border: `1px solid ${C.borderLight}`, borderRadius: 12, overflow: "hidden" }}>
            <div style={{ background: C.yellow, color: "#1a1d20", padding: "8px 12px", fontWeight: 800, fontSize: 11, letterSpacing: "0.08em", display: "flex", justifyContent: "space-between" }}>
              <span>MUDA #{i + 1}</span>
              <span style={{ opacity: 0.7 }}>{m.en}</span>
            </div>
            <div style={{ padding: 12 }}>
              <div style={{ color: C.white, fontWeight: 700, fontSize: 13.5 }}>{m.label}</div>
              <div style={{ color: C.textFaint, fontSize: 11, fontStyle: "italic", margin: "3px 0 10px" }}>{m.hint}</div>
              <TextArea storageKey={`${SLUG}.${m.key}`} rows={5} placeholder="Observaciones + dónde se ve + costo estimado." />
            </div>
          </div>
        ))}
      </div>

      <Card title="Síntesis · top 3 mudas a atacar" subtitle="Top 3 wastes to attack" accent="yellow" style={{ marginTop: 14 }}>
        <TextArea storageKey={`${SLUG}.top`} placeholder="Ordena por combinación de costo × facilidad de eliminación. Agrega hipótesis de ahorro." rows={6} />
      </Card>
    </ToolShell>
  );
}
