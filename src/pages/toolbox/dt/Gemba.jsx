import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea, ChecklistInputs } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import DataTable from "../../../components/DataTable";

const SLUG = "dt.gemba";

export default function Gemba() {
  return (
    <ToolShell
      tag="Empatizar · Design Thinking"
      title="Gemba Walks"
      subtitle="Ir al lugar donde las cosas pasan"
      intro="No se diagnostica en una sala de juntas. Se camina la operación, se observa, se pregunta sin interrumpir y se anota. El Gemba es el corazón del Paso 7."
    >
      <Grid cols={4} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.cliente`} label="Cliente" />
        <TextInput storageKey={`${SLUG}.area`} label="Área visitada" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
        <TextInput storageKey={`${SLUG}.hora`} label="Hora de visita" />
      </Grid>

      <Card title="Preparación previa · Checklist" subtitle="Pre-walk checklist" style={{ marginBottom: 16 }}>
        <ChecklistInputs storageKey={`${SLUG}.prep`} rows={6} placeholderPrefix="Paso" />
      </Card>

      <Card title="Bitácora de observaciones" subtitle="What I saw / heard" style={{ marginBottom: 16 }}>
        <DataTable
          storageKey={`${SLUG}.bitacora`}
          rows={12}
          columns={[
            { key: "hora", label: "Hora", width: "90px" },
            { key: "area", label: "Estación / Área", width: "1fr" },
            { key: "obs",  label: "Observación", width: "2fr", placeholder: "Qué vi, qué oí, qué olí..." },
            { key: "muda", label: "¿Muda?", type: "select", options: ["Sobreproducción","Espera","Transporte","Exceso de proceso","Inventario","Movimiento","Defecto","Talento","Comunicación excesiva"], width: "1.2fr" },
          ]}
        />
      </Card>

      <Grid cols={2} gap={14}>
        <Card title="Preguntas que me hice" subtitle="5 Whys en el piso">
          <TextArea storageKey={`${SLUG}.preguntas`} placeholder="¿Por qué esto pasa así? ¿Qué no encaja? ¿Qué me dicen los datos vs. lo que veo?" rows={6} />
        </Card>
        <Card title="Quick wins detectados" subtitle="Quick wins" accent="yellow">
          <TextArea storageKey={`${SLUG}.wins`} placeholder="Mejoras obvias de bajo costo que podemos atacar en la Maqueta Inicial." rows={6} />
        </Card>
      </Grid>

      <Card title="Cierre · Qué le digo al CEO" subtitle="CEO debrief" accent="yellow" style={{ marginTop: 14 }}>
        <TextArea storageKey={`${SLUG}.debrief`} placeholder="Top 3 hallazgos, 1 recomendación inmediata, riesgos a comunicar." rows={5} />
      </Card>
    </ToolShell>
  );
}
