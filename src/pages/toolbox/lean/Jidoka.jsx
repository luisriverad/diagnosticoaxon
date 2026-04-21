import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import DataTable from "../../../components/DataTable";

const SLUG = "lean.jidoka";

export default function Jidoka() {
  return (
    <ToolShell
      tag="Lean-Kaizen"
      title="Jidoka"
      subtitle="Autonomación — frenar para analizar"
      intro="Detectar, detener, señalar, y resolver. Identifica dónde AXON debe 'parar la línea' cuando algo se sale de especificación."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.proceso`} label="Proceso / Línea" />
        <TextInput storageKey={`${SLUG}.area`} label="Área" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Grid cols={2} gap={14}>
        <Card title="Condiciones 'normales'" subtitle="Normal state">
          <TextArea storageKey={`${SLUG}.normal`} placeholder="¿Cuál es el rango aceptable?" rows={6} />
        </Card>
        <Card title="Señales de anomalía" subtitle="Abnormal signals" accent="yellow">
          <TextArea storageKey={`${SLUG}.anomalia`} placeholder="Qué, cómo y cuándo detectar." rows={6} />
        </Card>
      </Grid>

      <Card title="Matriz de alertas · qué dispara, qué frena" subtitle="Alert matrix" style={{ marginTop: 14 }}>
        <DataTable
          storageKey={`${SLUG}.alertas`}
          rows={10}
          columns={[
            { key: "sensor",   label: "Sensor / KPI",   width: "1.4fr" },
            { key: "umbral",   label: "Umbral",         width: "0.8fr" },
            { key: "accion",   label: "Acción automática", width: "1.6fr" },
            { key: "humano",   label: "Humano que valida", width: "1.2fr" },
            { key: "sla",      label: "SLA respuesta",  width: "0.8fr" },
          ]}
        />
      </Card>
    </ToolShell>
  );
}
