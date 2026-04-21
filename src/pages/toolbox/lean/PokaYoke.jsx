import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import DataTable from "../../../components/DataTable";

const SLUG = "lean.poka-yoke";

export default function PokaYoke() {
  return (
    <ToolShell
      tag="Lean-Kaizen"
      title="Poka Yoke"
      subtitle="Anti-error · diseñar procesos que no permitan equivocarse"
      intro="Inventariamos errores humanos recurrentes y diseñamos el dispositivo (físico o digital) que los vuelve imposibles. Insumo directo para reglas de automatización del SIE."
    >
      <Grid cols={2} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.proceso`} label="Proceso analizado" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Card title="Catálogo de errores" subtitle="Error catalog" style={{ marginBottom: 14 }}>
        <DataTable
          storageKey={`${SLUG}.catalogo`}
          rows={10}
          columns={[
            { key: "error",      label: "Error humano",       width: "1.6fr" },
            { key: "impacto",    label: "Impacto",            type: "select", options: ["Bajo","Medio","Alto","Crítico"], width: "0.9fr" },
            { key: "frecuencia", label: "Frecuencia",         type: "select", options: ["Rara","Mensual","Semanal","Diaria"], width: "0.9fr" },
            { key: "poka",       label: "Dispositivo Poka-Yoke", width: "2fr" },
            { key: "tipo",       label: "Tipo", type: "select", options: ["Preventivo","Correctivo","Informativo"], width: "1fr" },
          ]}
        />
      </Card>

      <Grid cols={2} gap={14}>
        <Card title="Reglas automatizables en AXON" subtitle="Rules for SIE" accent="yellow">
          <TextArea storageKey={`${SLUG}.rules`} placeholder="¿Qué validaciones se pueden codificar directamente?" rows={6} />
        </Card>
        <Card title="Entrenamientos necesarios" subtitle="Training">
          <TextArea storageKey={`${SLUG}.training`} placeholder="Qué personas requieren capacitación puntual." rows={6} />
        </Card>
      </Grid>
    </ToolShell>
  );
}
