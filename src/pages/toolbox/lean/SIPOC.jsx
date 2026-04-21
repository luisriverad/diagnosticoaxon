import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import DataTable from "../../../components/DataTable";

const SLUG = "lean.sipoc";

export default function SIPOC() {
  return (
    <ToolShell
      tag="Lean-Kaizen"
      title="SIPOC"
      subtitle="Suppliers · Inputs · Process · Outputs · Customers"
      intro="Visión de alto nivel de cualquier proceso. Ideal para abrir sesiones de diagnóstico con gerentes y alinear vocabulario en 20 minutos."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.proceso`} label="Proceso analizado" placeholder="Ej. Cobranza B2B" />
        <TextInput storageKey={`${SLUG}.area`} label="Área dueña" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Grid cols={5} gap={12}>
        {[
          { k: "s", label: "Suppliers", es: "Proveedores" },
          { k: "i", label: "Inputs",    es: "Insumos" },
          { k: "p", label: "Process",   es: "Proceso" },
          { k: "o", label: "Outputs",   es: "Salidas" },
          { k: "c", label: "Customers", es: "Clientes" },
        ].map((col) => (
          <Card key={col.k} title={col.es} subtitle={col.label} accent={col.k === "p" ? "yellow" : undefined}>
            <TextArea storageKey={`${SLUG}.${col.k}`} placeholder={`Enumera cada ${col.es.toLowerCase()}`} rows={10} />
          </Card>
        ))}
      </Grid>

      <Card title="Pasos del proceso · detalle" subtitle="Process steps" style={{ marginTop: 14 }}>
        <DataTable
          storageKey={`${SLUG}.steps`}
          rows={10}
          columns={[
            { key: "n",    label: "#",          width: "60px" },
            { key: "paso", label: "Paso",        width: "2.2fr" },
            { key: "resp", label: "Responsable", width: "1.2fr" },
            { key: "ins",  label: "Input",       width: "1.2fr" },
            { key: "out",  label: "Output",      width: "1.2fr" },
          ]}
        />
      </Card>
    </ToolShell>
  );
}
