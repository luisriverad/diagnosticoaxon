import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import DataTable from "../../../components/DataTable";

const SLUG = "lean.keiretsu";

export default function Keiretsu() {
  return (
    <ToolShell
      tag="Lean-Kaizen"
      title="Keiretsu"
      subtitle="Proveedor interno · vinculación entre áreas"
      intro="Cada área debe tratar a la siguiente como cliente interno. Aquí definimos SLAs, entregables y medición entre áreas — insumo clave para el Modelo Operativo."
    >
      <Grid cols={2} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.proceso`} label="Cadena de valor analizada" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Card title="Contratos internos · Área → Área" subtitle="Internal SLAs" style={{ marginBottom: 14 }}>
        <DataTable
          storageKey={`${SLUG}.slas`}
          rows={10}
          columns={[
            { key: "proveedora", label: "Área proveedora",  width: "1.2fr" },
            { key: "cliente",    label: "Área cliente",     width: "1.2fr" },
            { key: "entregable", label: "Entregable",       width: "1.6fr" },
            { key: "sla",        label: "SLA (tiempo/calidad)", width: "1.2fr" },
            { key: "kpi",        label: "KPI medición",     width: "1.2fr" },
          ]}
        />
      </Card>

      <Grid cols={2} gap={14}>
        <Card title="Fricciones detectadas" subtitle="Observed frictions">
          <TextArea storageKey={`${SLUG}.friccion`} placeholder="Dónde hay reclamos, retrabajo, peloteo entre áreas." rows={5} />
        </Card>
        <Card title="Decisiones de rediseño" subtitle="Redesign" accent="yellow">
          <TextArea storageKey={`${SLUG}.redesign`} placeholder="Ajustes de interfaz / handoff entre áreas." rows={5} />
        </Card>
      </Grid>
    </ToolShell>
  );
}
