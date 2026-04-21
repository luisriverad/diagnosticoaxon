import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea, ChecklistInputs } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import DataTable from "../../../components/DataTable";

const SLUG = "dt.user-testing";

export default function UserTesting() {
  return (
    <ToolShell
      tag="Probar · Design Thinking"
      title="User Testing"
      subtitle="Seguimiento a maquetas funcionales"
      intro="Cada vez que entregamos una maqueta funcional al cliente, registramos qué tarea se probó, cómo reaccionó, qué se rompió y qué descubrimos."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.maqueta`} label="Maqueta / Versión" />
        <TextInput storageKey={`${SLUG}.usuario`} label="Usuario probado" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Card title="Objetivos de la sesión" subtitle="Session objectives" style={{ marginBottom: 14 }}>
        <ChecklistInputs storageKey={`${SLUG}.obj`} rows={5} placeholderPrefix="Objetivo" />
      </Card>

      <Card title="Bitácora · Tareas observadas" subtitle="Task observations" style={{ marginBottom: 14 }}>
        <DataTable
          storageKey={`${SLUG}.tasks`}
          rows={10}
          columns={[
            { key: "tarea",      label: "Tarea",           width: "1.4fr" },
            { key: "exito",      label: "Éxito",           type: "select", options: ["Sí","No","Parcial"], width: "0.8fr" },
            { key: "tiempo",     label: "Tiempo",          width: "0.8fr", placeholder: "mm:ss" },
            { key: "friccion",   label: "Fricción observada", width: "2fr" },
            { key: "reaccion",   label: "Reacción emocional", width: "1.2fr" },
          ]}
        />
      </Card>

      <Grid cols={2} gap={14}>
        <Card title="Hallazgos" subtitle="Findings">
          <TextArea storageKey={`${SLUG}.hallazgos`} placeholder="Qué nos dijo la prueba (más allá de lo que dijo el usuario)." rows={6} />
        </Card>
        <Card title="Cambios a incorporar" subtitle="Actions" accent="yellow">
          <TextArea storageKey={`${SLUG}.cambios`} placeholder="Ajustes concretos para la siguiente iteración." rows={6} />
        </Card>
      </Grid>
    </ToolShell>
  );
}
