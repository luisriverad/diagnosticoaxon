import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea, Select } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import DataTable from "../../../components/DataTable";

const SLUG = "dt.validacion";

export default function ValidacionHipotesis() {
  return (
    <ToolShell
      tag="Probar · Design Thinking"
      title="Validación de Hipótesis"
      subtitle="Sistema de disciplina interna"
      intro="Toda afirmación fuerte que usemos en pitch, maqueta o cotización debe poder probarse. Aquí rastreamos hipótesis, métodos y evidencia real."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.proyecto`} label="Proyecto / Cliente" />
        <TextInput storageKey={`${SLUG}.resp`} label="Responsable" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Card title="Registro de hipótesis" subtitle="Hypothesis tracker" style={{ marginBottom: 14 }}>
        <DataTable
          storageKey={`${SLUG}.hyp`}
          rows={10}
          columns={[
            { key: "hip",      label: "Hipótesis",      width: "2fr" },
            { key: "metodo",   label: "Método de prueba", width: "1.4fr" },
            { key: "criterio", label: "Criterio éxito", width: "1fr" },
            { key: "estado",   label: "Estado", type: "select", options: ["Pendiente","En prueba","Validada","Refutada"], width: "1fr" },
            { key: "evidencia",label: "Evidencia", width: "1.6fr" },
          ]}
        />
      </Card>

      <Grid cols={2} gap={14}>
        <Card title="Aprendizajes acumulados" subtitle="Learnings">
          <TextArea storageKey={`${SLUG}.learn`} placeholder="Qué ya sabemos con evidencia." rows={6} />
        </Card>
        <Card title="Decisiones disparadas" subtitle="Decisions" accent="yellow">
          <TextArea storageKey={`${SLUG}.dec`} placeholder="Pivotes, ajustes de scope, criterios de go/no-go." rows={6} />
        </Card>
      </Grid>
    </ToolShell>
  );
}
