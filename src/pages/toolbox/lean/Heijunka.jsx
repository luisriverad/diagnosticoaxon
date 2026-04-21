import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import DataTable from "../../../components/DataTable";

const SLUG = "lean.heijunka";

export default function Heijunka() {
  return (
    <ToolShell
      tag="Lean-Kaizen"
      title="Heijunka"
      subtitle="Nivelación de cargas"
      intro="Distribuye el trabajo en el tiempo para evitar picos y valles. Útil para equilibrar carga entre personas, áreas o semanas."
    >
      <Grid cols={2} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.periodo`} label="Periodo analizado" placeholder="Ej. Semana 14" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Card title="Asignación nivelada" subtitle="Level loading grid" style={{ marginBottom: 14 }}>
        <DataTable
          storageKey={`${SLUG}.grid`}
          rows={10}
          columns={[
            { key: "persona", label: "Persona / Área", width: "1.4fr" },
            { key: "lun",     label: "Lun", width: "1fr" },
            { key: "mar",     label: "Mar", width: "1fr" },
            { key: "mie",     label: "Mié", width: "1fr" },
            { key: "jue",     label: "Jue", width: "1fr" },
            { key: "vie",     label: "Vie", width: "1fr" },
          ]}
        />
      </Card>

      <Grid cols={2} gap={14}>
        <Card title="Picos detectados" subtitle="Peaks">
          <TextArea storageKey={`${SLUG}.picos`} placeholder="Qué cargas se concentran y por qué." rows={5} />
        </Card>
        <Card title="Acciones de nivelación" subtitle="Actions" accent="yellow">
          <TextArea storageKey={`${SLUG}.acciones`} placeholder="Cómo redistribuir la carga sin romper el flujo." rows={5} />
        </Card>
      </Grid>
    </ToolShell>
  );
}
