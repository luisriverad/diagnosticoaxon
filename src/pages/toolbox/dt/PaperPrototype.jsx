import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea, ChecklistInputs } from "../../../components/Field";
import { Grid } from "../../../components/Grid";

const SLUG = "dt.paper-proto";

export default function PaperPrototype() {
  return (
    <ToolShell
      tag="Prototipar · Design Thinking"
      title="Paper Prototype Digital"
      subtitle="Explicar al equipo interno antes de codear"
      intro="Antes de que Gabriel Newman escriba una línea, tenemos que poder dibujar el flujo completo en papel (o en esta plantilla). Si aquí no se entiende, en código tampoco."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.cliente`} label="Cliente" />
        <TextInput storageKey={`${SLUG}.modulo`} label="Módulo / pantalla" placeholder="Ej. Dashboard ejecutivo" />
        <TextInput storageKey={`${SLUG}.version`} label="Versión" placeholder="v0.1 — Maqueta Inicial" />
      </Grid>

      <Card title="Propósito de esta pantalla" subtitle="Purpose" style={{ marginBottom: 16 }}>
        <TextArea storageKey={`${SLUG}.proposito`} placeholder="¿Qué problema resuelve esta pantalla para el usuario?" rows={3} />
      </Card>

      <Grid cols={2} gap={14}>
        <Card title="Usuario objetivo" subtitle="Primary user">
          <TextArea storageKey={`${SLUG}.usuario`} placeholder="Quién la usa, cuándo, desde qué dispositivo." rows={4} />
        </Card>
        <Card title="Dato principal que debe ver" subtitle="Primary insight">
          <TextArea storageKey={`${SLUG}.dato`} placeholder="Si sólo pudiera ver UNA cosa al abrir, ¿qué sería?" rows={4} />
        </Card>
      </Grid>

      <Card title="Secciones / bloques en pantalla (wireframe textual)" subtitle="Layout blocks" style={{ marginTop: 14 }}>
        <TextArea storageKey={`${SLUG}.layout`} placeholder={`HEADER: título + filtros + botón exportar
LEFT: navegación por módulo
CENTER: 4 KPI cards + gráfico de tendencia
RIGHT: alertas y siguientes acciones...`} rows={10} />
      </Card>

      <Grid cols={2} gap={14} style={{ marginTop: 14 }}>
        <Card title="Datos de entrada / fuentes" subtitle="Data inputs">
          <TextArea storageKey={`${SLUG}.inputs`} placeholder="Qué sistemas alimentan esta pantalla (CRM, ERP, Drive, etc.)" rows={4} />
        </Card>
        <Card title="Datos de salida / acciones" subtitle="Outputs & actions">
          <TextArea storageKey={`${SLUG}.outputs`} placeholder="Qué decisiones o acciones dispara este tablero." rows={4} />
        </Card>
      </Grid>

      <Card title="Checklist de validación" subtitle="Ready for hand-off" accent="yellow" style={{ marginTop: 14 }}>
        <ChecklistInputs
          storageKey={`${SLUG}.checklist`}
          rows={8}
          placeholderPrefix="Criterio"
        />
      </Card>
    </ToolShell>
  );
}
