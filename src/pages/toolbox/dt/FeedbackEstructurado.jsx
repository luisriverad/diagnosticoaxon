import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea, RepeatingList } from "../../../components/Field";
import { Grid } from "../../../components/Grid";

const SLUG = "dt.feedback";

export default function FeedbackEstructurado() {
  return (
    <ToolShell
      tag="Probar · Design Thinking"
      title="Feedback Estructurado"
      subtitle="Cuestionarios guiados · cliente / usuarios"
      intro="Evita el 'me gustó / no me gustó'. Forza al usuario a evaluar en dimensiones concretas para obtener datos comparables entre iteraciones."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.sesion`} label="Sesión / Iteración" />
        <TextInput storageKey={`${SLUG}.usuario`} label="Usuario" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Grid cols={2} gap={14}>
        <Card title="I LIKE" subtitle="Qué me gustó" accent="yellow">
          <RepeatingList storageKey={`${SLUG}.like`} rows={6} placeholderPrefix="Aspecto positivo" />
        </Card>
        <Card title="I WISH" subtitle="Qué me gustaría que tuviera">
          <RepeatingList storageKey={`${SLUG}.wish`} rows={6} placeholderPrefix="Deseo" />
        </Card>
        <Card title="WHAT IF" subtitle="Qué tal si...">
          <RepeatingList storageKey={`${SLUG}.whatif`} rows={6} placeholderPrefix="Idea" />
        </Card>
        <Card title="I WONDER" subtitle="Me pregunto...">
          <RepeatingList storageKey={`${SLUG}.wonder`} rows={6} placeholderPrefix="Pregunta" />
        </Card>
      </Grid>

      <Card title="Síntesis y acciones" subtitle="Synthesis" accent="yellow" style={{ marginTop: 14 }}>
        <TextArea storageKey={`${SLUG}.sintesis`} placeholder="Top 3 cambios derivados de este feedback." rows={5} />
      </Card>
    </ToolShell>
  );
}
