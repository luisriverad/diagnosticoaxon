import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import { C } from "../../../theme";

const SLUG = "dt.jtbd";

export default function JTBD() {
  return (
    <ToolShell
      tag="Empatizar · Design Thinking"
      title="Jobs To Be Done"
      subtitle="JTBD"
      intro="El cliente no compra un producto, 'contrata' una solución para hacer un trabajo. Aquí identificamos qué trabajo real necesita 'hacer' el CEO y su equipo — y cómo AXON lo cumple mejor que lo actual."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.proyecto`} label="Proyecto / Cliente" placeholder="Nombre del cliente" />
        <TextInput storageKey={`${SLUG}.persona`} label="Persona" placeholder="CEO / rol específico" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Card title="Statement del Job To Be Done" subtitle="Core job statement" accent="yellow" style={{ marginBottom: 16 }}>
        <div style={{ background: C.inputBg, border: `1px solid ${C.borderFaint}`, borderRadius: 10, padding: 18, color: C.white, fontSize: 15, lineHeight: 1.6 }}>
          <strong style={{ color: C.yellow }}>Cuando</strong>
          <TextArea storageKey={`${SLUG}.cuando`} placeholder="situación / contexto" rows={2} />
          <strong style={{ color: C.yellow, marginTop: 8, display: "block" }}>quiero</strong>
          <TextArea storageKey={`${SLUG}.quiero`} placeholder="motivación / objetivo funcional, emocional o social" rows={2} />
          <strong style={{ color: C.yellow, marginTop: 8, display: "block" }}>para que</strong>
          <TextArea storageKey={`${SLUG}.paraQue`} placeholder="resultado esperado" rows={2} />
        </div>
      </Card>

      <Grid cols={3} gap={14}>
        <Card title="Job funcional" subtitle="Functional">
          <TextArea storageKey={`${SLUG}.funcional`} placeholder="¿Qué tarea concreta resuelve?" rows={5} />
        </Card>
        <Card title="Job emocional" subtitle="Emotional">
          <TextArea storageKey={`${SLUG}.emocional`} placeholder="¿Cómo quiere sentirse al resolverlo?" rows={5} />
        </Card>
        <Card title="Job social" subtitle="Social">
          <TextArea storageKey={`${SLUG}.social`} placeholder="¿Cómo quiere ser visto por otros?" rows={5} />
        </Card>
      </Grid>

      <Grid cols={2} gap={14} style={{ marginTop: 14 }}>
        <Card title="Obstáculos actuales" subtitle="Current blockers">
          <TextArea storageKey={`${SLUG}.obstaculos`} placeholder="¿Qué impide hoy que lo haga bien?" rows={5} />
        </Card>
        <Card title="Cómo AXON cumple el job" subtitle="AXON fit" accent="yellow">
          <TextArea storageKey={`${SLUG}.fit`} placeholder="Traducción directa a capacidades del SIE." rows={5} />
        </Card>
      </Grid>
    </ToolShell>
  );
}
