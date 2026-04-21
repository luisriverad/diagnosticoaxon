import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea, RepeatingList } from "../../../components/Field";
import { Grid } from "../../../components/Grid";

const SLUG = "dt.hmw";

export default function HowMightWe() {
  return (
    <ToolShell
      tag="Definir · Design Thinking"
      title="How Might We"
      subtitle="HMW — Replantear el problema como oportunidad"
      intro="Convierte los insights del Gemba / entrevistas en preguntas 'How Might We' que abran espacio creativo sin cerrar prematuramente la solución."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.cliente`} label="Cliente" />
        <TextInput storageKey={`${SLUG}.area`} label="Área / Modelo" placeholder="Ej. Operativo" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Card title="1. Insight del usuario" subtitle="User insight" style={{ marginBottom: 14 }}>
        <TextArea storageKey={`${SLUG}.insight`} placeholder="¿Qué encontramos? Cita textual, dolor, observación de Gemba..." rows={4} />
      </Card>

      <Card title="2. Necesidad detectada" subtitle="Need" style={{ marginBottom: 14 }}>
        <TextArea storageKey={`${SLUG}.necesidad`} placeholder="¿Qué necesita realmente el usuario?" rows={3} />
      </Card>

      <Card title="3. Preguntas HMW generadas" subtitle="Questions" style={{ marginBottom: 14 }}>
        <RepeatingList storageKey={`${SLUG}.questions`} rows={8} placeholderPrefix="¿Cómo podríamos" />
      </Card>

      <Grid cols={2} gap={14}>
        <Card title="HMW seleccionada" subtitle="Chosen question" accent="yellow">
          <TextArea storageKey={`${SLUG}.selected`} placeholder="La pregunta que mejor equilibra ambición y viabilidad." rows={3} />
        </Card>
        <Card title="Por qué esta" subtitle="Rationale">
          <TextArea storageKey={`${SLUG}.rationale`} placeholder="Criterios de selección, impacto esperado, conexión con pilares AXON." rows={3} />
        </Card>
      </Grid>
    </ToolShell>
  );
}
