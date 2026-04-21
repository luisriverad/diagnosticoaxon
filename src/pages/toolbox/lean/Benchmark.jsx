import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import DataTable from "../../../components/DataTable";

const SLUG = "lean.benchmark";

export default function Benchmark() {
  return (
    <ToolShell
      tag="Lean-Kaizen"
      title="Benchmark"
      subtitle="Comparación contra competidores y best-in-class"
      intro="¿Dónde estamos realmente? Comparación estructurada contra la competencia directa, el líder de categoría y mejores prácticas externas."
    >
      <Grid cols={2} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.tema`} label="Tema / Capacidad" placeholder="Ej. Velocidad de cotización" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Card title="Matriz comparativa" subtitle="Comparison matrix" style={{ marginBottom: 14 }}>
        <DataTable
          storageKey={`${SLUG}.matriz`}
          rows={10}
          columns={[
            { key: "dim",    label: "Dimensión",     width: "1.4fr" },
            { key: "nos",    label: "Nosotros",      width: "1fr" },
            { key: "comp1",  label: "Competidor 1",  width: "1fr" },
            { key: "comp2",  label: "Competidor 2",  width: "1fr" },
            { key: "best",   label: "Best-in-class", width: "1fr" },
            { key: "gap",    label: "Gap", type: "select", options: ["Arriba","Paridad","Debajo","Crítico"], width: "0.9fr" },
          ]}
        />
      </Card>

      <Grid cols={2} gap={14}>
        <Card title="Brechas críticas" subtitle="Critical gaps">
          <TextArea storageKey={`${SLUG}.gaps`} placeholder="Dónde quedamos debajo y por qué." rows={5} />
        </Card>
        <Card title="Ventajas a defender" subtitle="Moats" accent="yellow">
          <TextArea storageKey={`${SLUG}.moats`} placeholder="Dónde somos superiores y cómo protegerlo." rows={5} />
        </Card>
      </Grid>
    </ToolShell>
  );
}
