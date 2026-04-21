import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import DataTable from "../../../components/DataTable";

const SLUG = "dt.morfologica";

export default function MatrizMorfologica() {
  return (
    <ToolShell
      tag="Idear · Design Thinking"
      title="Matriz Morfológica"
      subtitle="Combinar lo que ya existe"
      intro="Lista los parámetros del reto, enumera opciones por parámetro, y combina — la mayoría de las innovaciones son recombinaciones nuevas de piezas existentes."
    >
      <Grid cols={2} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.reto`} label="Reto / Solución a diseñar" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Card title="Matriz · Parámetros × Opciones" subtitle="Parameters × Options" style={{ marginBottom: 16 }}>
        <DataTable
          storageKey={`${SLUG}.matriz`}
          rows={8}
          columns={[
            { key: "param",  label: "Parámetro", width: "1.3fr", placeholder: "Ej. Frecuencia de reporte" },
            { key: "opt1",   label: "Opción A",  width: "1fr" },
            { key: "opt2",   label: "Opción B",  width: "1fr" },
            { key: "opt3",   label: "Opción C",  width: "1fr" },
            { key: "opt4",   label: "Opción D",  width: "1fr" },
          ]}
        />
      </Card>

      <Grid cols={2} gap={14}>
        <Card title="Combinación recomendada" subtitle="Chosen combination" accent="yellow">
          <TextArea storageKey={`${SLUG}.combo`} placeholder="Ej. A1 + B3 + C2 + ..." rows={4} />
        </Card>
        <Card title="Argumento y siguiente paso" subtitle="Rationale & next step">
          <TextArea storageKey={`${SLUG}.next`} placeholder="Por qué esta combinación; qué prototipo se desprende." rows={4} />
        </Card>
      </Grid>
    </ToolShell>
  );
}
