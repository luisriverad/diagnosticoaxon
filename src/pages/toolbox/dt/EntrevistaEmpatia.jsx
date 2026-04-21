import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea, RepeatingList } from "../../../components/Field";
import { Grid } from "../../../components/Grid";

const SLUG = "dt.entrevista-empatia";

export default function EntrevistaEmpatia() {
  return (
    <ToolShell
      tag="Empatizar · Design Thinking"
      title="Entrevista de Empatía"
      subtitle="Empathy Interview"
      intro="Sistema para entrar a la operación del cliente y sacar verdades que no se ven. Subir gerentes y directivos al barco, ganárselos, y escuchar lo que el CEO no escucha."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.entrevistado`} label="Entrevistado" placeholder="Nombre" />
        <TextInput storageKey={`${SLUG}.rol`} label="Rol / Puesto" placeholder="Ej. Gerente Operaciones" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Card title="Rompehielo · Quién es esta persona" subtitle="Ice breaker">
          <TextArea storageKey={`${SLUG}.rompehielo`} placeholder="¿Cómo llegó a la empresa? ¿Cuánto lleva? ¿Qué se enorgullece de hacer?" rows={3} />
        </Card>

        <Card title="Su día típico" subtitle="A day in the life">
          <TextArea storageKey={`${SLUG}.dia`} placeholder="Describe un día normal de trabajo — hora por hora si es posible." rows={5} />
        </Card>

        <Card title="Preguntas abiertas (anotar respuestas literales)" subtitle="Open questions — verbatim">
          <Grid cols={2} gap={14}>
            <TextArea storageKey={`${SLUG}.q1`} label="¿Qué te funciona bien hoy?" rows={4} />
            <TextArea storageKey={`${SLUG}.q2`} label="¿Qué te frustra o te hace perder tiempo?" rows={4} />
            <TextArea storageKey={`${SLUG}.q3`} label="¿Qué información necesitas y no tienes?" rows={4} />
            <TextArea storageKey={`${SLUG}.q4`} label="¿Qué harías si pudieras cambiar una sola cosa?" rows={4} />
            <TextArea storageKey={`${SLUG}.q5`} label="¿Cómo reportas arriba? ¿Qué esperan de ti?" rows={4} />
            <TextArea storageKey={`${SLUG}.q6`} label="¿Qué piensas del CEO / dueño?" rows={4} />
          </Grid>
        </Card>

        <Card title="Citas textuales que impactan" subtitle="Verbatim quotes">
          <RepeatingList storageKey={`${SLUG}.quotes`} rows={6} placeholderPrefix="Cita" />
        </Card>

        <Card title="Insights del especialista" subtitle="Management insights" accent="yellow">
          <TextArea storageKey={`${SLUG}.insights`} placeholder="Mis lecturas de esta conversación. Lo que NO dijo pero se sintió. Lo que me dice del CEO. Lo que me dice del sistema actual." rows={6} />
        </Card>
      </div>
    </ToolShell>
  );
}
