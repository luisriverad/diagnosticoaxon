import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";

const SLUG = "dt.mapa-empatia";

export default function MapaEmpatia() {
  return (
    <ToolShell
      tag="Empatizar · Design Thinking"
      title="Mapa de Empatía"
      subtitle="Empathy Map"
      intro="Construye la visión 360° del usuario / cliente del sistema. Lo que piensa, siente, dice y hace — más dolores y ganancias — para diseñar un SIE que realmente le resuelva la vida."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.persona`} label="Persona / Perfil" placeholder="Ej. CEO Juan Pérez" />
        <TextInput storageKey={`${SLUG}.rol`} label="Rol / Contexto" placeholder="Ej. Dueño de PYME 150 empleados" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Grid cols={2} gap={14}>
        <Card title="PIENSA Y SIENTE" subtitle="Thinks & feels">
          <TextArea storageKey={`${SLUG}.piensa`} placeholder="¿Qué le quita el sueño? ¿Qué aspiraciones tiene? ¿Qué preocupaciones internas?" rows={6} />
        </Card>
        <Card title="OYE" subtitle="Hears">
          <TextArea storageKey={`${SLUG}.oye`} placeholder="¿Qué le dicen sus pares? ¿Qué le recomienda su familia? ¿Qué consume en medios / redes?" rows={6} />
        </Card>
        <Card title="VE" subtitle="Sees">
          <TextArea storageKey={`${SLUG}.ve`} placeholder="¿Qué observa en su entorno? ¿Qué hace la competencia? ¿Qué ve a diario en su operación?" rows={6} />
        </Card>
        <Card title="DICE Y HACE" subtitle="Says & does">
          <TextArea storageKey={`${SLUG}.dice`} placeholder="¿Qué declara en público? ¿Cómo actúa en juntas? ¿Coherencia entre discurso y acción?" rows={6} />
        </Card>
      </Grid>

      <Grid cols={2} gap={14} style={{ marginTop: 14 }}>
        <Card title="DOLORES" subtitle="Pains" accent="#ef4444">
          <TextArea storageKey={`${SLUG}.dolores`} placeholder="Frustraciones, obstáculos, miedos, riesgos que percibe." rows={5} />
        </Card>
        <Card title="GANANCIAS" subtitle="Gains" accent="yellow">
          <TextArea storageKey={`${SLUG}.ganancias`} placeholder="Resultados que espera, beneficios, deseos, mediciones de éxito." rows={5} />
        </Card>
      </Grid>
    </ToolShell>
  );
}
