import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";

const SLUG = "dt.context-map";

export default function ContextMap() {
  return (
    <ToolShell
      tag="Definir · Design Thinking"
      title="Context Map"
      subtitle="Mapa de contexto — ampliar la visión"
      intro="Antes de diseñar, mira alrededor. Qué tendencias, competidores, regulaciones, tecnologías y factores culturales empujan u obstaculizan el problema."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.cliente`} label="Cliente" />
        <TextInput storageKey={`${SLUG}.tema`} label="Tema / Reto" placeholder="Ej. Integración ERP-CRM" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Grid cols={2} gap={14}>
        <Card title="Tendencias sociales" subtitle="Social trends">
          <TextArea storageKey={`${SLUG}.social`} placeholder="Cambios culturales, demográficos, hábitos." rows={5} />
        </Card>
        <Card title="Tendencias tecnológicas" subtitle="Tech trends">
          <TextArea storageKey={`${SLUG}.tech`} placeholder="IA, automatización, plataformas emergentes." rows={5} />
        </Card>
        <Card title="Tendencias económicas" subtitle="Economic trends">
          <TextArea storageKey={`${SLUG}.econ`} placeholder="Inflación, costos, acceso a capital, tipo de cambio." rows={5} />
        </Card>
        <Card title="Tendencias políticas / legales" subtitle="Political / Legal">
          <TextArea storageKey={`${SLUG}.pol`} placeholder="Regulación, fiscal, laboral, datos personales." rows={5} />
        </Card>
        <Card title="Competencia directa" subtitle="Direct competition">
          <TextArea storageKey={`${SLUG}.competencia`} placeholder="Quién compite por el mismo cliente y cómo." rows={5} />
        </Card>
        <Card title="Actores / aliados" subtitle="Stakeholders & allies">
          <TextArea storageKey={`${SLUG}.aliados`} placeholder="Proveedores, partners, cámaras, gobierno." rows={5} />
        </Card>
        <Card title="Incertidumbres" subtitle="Uncertainties">
          <TextArea storageKey={`${SLUG}.incertidumbres`} placeholder="Qué NO sabemos que podría cambiar el juego." rows={5} />
        </Card>
        <Card title="Oportunidades y amenazas" subtitle="Opportunities & threats" accent="yellow">
          <TextArea storageKey={`${SLUG}.ot`} placeholder="Síntesis ejecutiva del contexto." rows={5} />
        </Card>
      </Grid>
    </ToolShell>
  );
}
