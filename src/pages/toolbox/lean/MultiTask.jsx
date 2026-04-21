import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import DataTable from "../../../components/DataTable";

const SLUG = "lean.multi-task";

export default function MultiTask() {
  return (
    <ToolShell
      tag="Lean-Kaizen"
      title="Multi-Task / Multi-Formación"
      subtitle="Skills matrix — multifuncionalidad del equipo"
      intro="Matriz de dominios por persona. Detecta dependencias de una sola cabeza y priorida capacitación cruzada para liberar al CEO."
    >
      <Grid cols={2} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.equipo`} label="Equipo / Área" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Card title="Matriz de habilidades" subtitle="Skills matrix" style={{ marginBottom: 14 }}>
        <DataTable
          storageKey={`${SLUG}.matriz`}
          rows={10}
          columns={[
            { key: "persona", label: "Persona", width: "1.4fr" },
            { key: "s1",      label: "Skill 1", type: "select", options: ["—","1 Nulo","2 Aprendiz","3 Ejecuta","4 Domina","5 Enseña"], width: "1fr" },
            { key: "s2",      label: "Skill 2", type: "select", options: ["—","1 Nulo","2 Aprendiz","3 Ejecuta","4 Domina","5 Enseña"], width: "1fr" },
            { key: "s3",      label: "Skill 3", type: "select", options: ["—","1 Nulo","2 Aprendiz","3 Ejecuta","4 Domina","5 Enseña"], width: "1fr" },
            { key: "s4",      label: "Skill 4", type: "select", options: ["—","1 Nulo","2 Aprendiz","3 Ejecuta","4 Domina","5 Enseña"], width: "1fr" },
            { key: "s5",      label: "Skill 5", type: "select", options: ["—","1 Nulo","2 Aprendiz","3 Ejecuta","4 Domina","5 Enseña"], width: "1fr" },
          ]}
        />
      </Card>

      <Grid cols={2} gap={14}>
        <Card title="Dependencias críticas de una sola cabeza" subtitle="Single point of failure">
          <TextArea storageKey={`${SLUG}.sof`} placeholder="Procesos o clientes que dependen de una sola persona." rows={5} />
        </Card>
        <Card title="Plan de capacitación cruzada" subtitle="Cross-training plan" accent="yellow">
          <TextArea storageKey={`${SLUG}.plan`} placeholder="Quién entrena a quién, en qué, cuándo." rows={5} />
        </Card>
      </Grid>
    </ToolShell>
  );
}
