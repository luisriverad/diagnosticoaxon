import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea, ChecklistInputs } from "../../../components/Field";
import { Grid } from "../../../components/Grid";

const SLUG = "dt.mvp";

export default function MVP() {
  return (
    <ToolShell
      tag="Prototipar · Design Thinking"
      title="MVP Canvas · Orden de Trabajo"
      subtitle="MVP Canvas for Maqueta Inicial / Final"
      intro="Esta herramienta ES crítica. La Maqueta Final es la Orden de Trabajo para Gabriel Newman. Este canvas es su insumo formal."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.cliente`} label="Cliente" />
        <TextInput storageKey={`${SLUG}.modulo`} label="Módulo / Alcance" placeholder="Ej. Dashboard ejecutivo" />
        <TextInput storageKey={`${SLUG}.version`} label="Tipo" placeholder="Maqueta Inicial / Final" />
      </Grid>

      <Grid cols={2} gap={14}>
        <Card title="1. Propuesta de valor del módulo" subtitle="Value proposition" accent="yellow">
          <TextArea storageKey={`${SLUG}.propuesta`} placeholder="¿Qué resuelve este MVP para el CEO?" rows={5} />
        </Card>
        <Card title="2. Usuarios / beneficiarios" subtitle="Users">
          <TextArea storageKey={`${SLUG}.usuarios`} placeholder="CEO, director financiero, gerente comercial..." rows={5} />
        </Card>
        <Card title="3. Uso" subtitle="Use cases">
          <TextArea storageKey={`${SLUG}.uso`} placeholder="Top 3-5 casos de uso priorizados." rows={5} />
        </Card>
        <Card title="4. Interfaces" subtitle="UI surfaces">
          <TextArea storageKey={`${SLUG}.interfaces`} placeholder="Web dashboard, alerta WhatsApp, reporte PDF..." rows={5} />
        </Card>
        <Card title="5. Necesidades de IA" subtitle="AI requirements">
          <TextArea storageKey={`${SLUG}.ai`} placeholder="Modelos a integrar. Nota: el cliente los contrata; AXON los integra." rows={5} />
        </Card>
        <Card title="6. Hosting" subtitle="Hosting">
          <TextArea storageKey={`${SLUG}.hosting`} placeholder="Servidor dedicado, AWS, Azure, GCP; región; SLA." rows={5} />
        </Card>
        <Card title="7. Sistemas a integrar" subtitle="Integrations">
          <TextArea storageKey={`${SLUG}.integraciones`} placeholder="CRM, ERP, Drive, WhatsApp, Excel, RRHH, inventarios, propios." rows={5} />
        </Card>
        <Card title="8. Necesidades de mantenimiento" subtitle="Maintenance (residual AXON)">
          <TextArea storageKey={`${SLUG}.mantenimiento`} placeholder="Frecuencia, alcance, SLAs — esto se vuelve ingreso residual." rows={5} />
        </Card>
      </Grid>

      <Card title="Scope que SÍ incluye (mínimo viable)" subtitle="In scope" style={{ marginTop: 14 }}>
        <ChecklistInputs storageKey={`${SLUG}.inScope`} rows={10} placeholderPrefix="Requisito" />
      </Card>

      <Card title="Scope que NO incluye (explícitamente)" subtitle="Out of scope" style={{ marginTop: 14 }}>
        <ChecklistInputs storageKey={`${SLUG}.outScope`} rows={6} placeholderPrefix="Exclusión" />
      </Card>

      <Grid cols={2} gap={14} style={{ marginTop: 14 }}>
        <Card title="Hipótesis a validar con el MVP" subtitle="Hypotheses">
          <TextArea storageKey={`${SLUG}.hipotesis`} placeholder="¿Qué creencias estamos poniendo a prueba?" rows={5} />
        </Card>
        <Card title="Métricas de éxito del MVP" subtitle="Success metrics" accent="yellow">
          <TextArea storageKey={`${SLUG}.metricas`} placeholder="Qué números dirán si funcionó o no." rows={5} />
        </Card>
      </Grid>

      <Card title="VoBo del especialista en Management" subtitle="Internal sign-off" accent="yellow" style={{ marginTop: 14 }}>
        <TextArea storageKey={`${SLUG}.vobo`} placeholder="Decisión final antes de pasarlo a cotización con Gabriel Newman." rows={3} />
      </Card>
    </ToolShell>
  );
}
