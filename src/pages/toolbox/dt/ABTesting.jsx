import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import { C } from "../../../theme";

const SLUG = "dt.ab-testing";

export default function ABTesting() {
  return (
    <ToolShell
      tag="Probar · Design Thinking"
      title="A/B Testing"
      subtitle="Sistema 'ácido' — decide con datos, no con ego"
      intro="Cuando hay dos caminos, probamos los dos en paralelo y dejamos que el número decida. Útil para resolver debates internos sin quemar relaciones."
    >
      <Grid cols={3} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.hipotesis`} label="Hipótesis" placeholder="Si X, entonces Y" />
        <TextInput storageKey={`${SLUG}.metrica`} label="Métrica primaria" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha inicio" type="date" />
      </Grid>

      <Grid cols={2} gap={14}>
        <Card title="Variante A" subtitle="Control" accent={C.gray}>
          <TextArea storageKey={`${SLUG}.a.desc`} label="Descripción" rows={4} />
          <div style={{ height: 8 }} />
          <TextArea storageKey={`${SLUG}.a.result`} label="Resultado" rows={4} />
        </Card>
        <Card title="Variante B" subtitle="Tratamiento" accent="yellow">
          <TextArea storageKey={`${SLUG}.b.desc`} label="Descripción" rows={4} />
          <div style={{ height: 8 }} />
          <TextArea storageKey={`${SLUG}.b.result`} label="Resultado" rows={4} />
        </Card>
      </Grid>

      <Grid cols={3} gap={14} style={{ marginTop: 14 }}>
        <Card title="Muestra / duración" subtitle="Sample & duration">
          <TextArea storageKey={`${SLUG}.muestra`} placeholder="Tamaño de muestra, tiempo, segmento." rows={4} />
        </Card>
        <Card title="Diferencia mínima significativa" subtitle="MDE">
          <TextArea storageKey={`${SLUG}.mde`} placeholder="¿Qué tan grande debe ser la diferencia para actuar?" rows={4} />
        </Card>
        <Card title="Conclusión" subtitle="Verdict" accent="yellow">
          <TextArea storageKey={`${SLUG}.verdict`} placeholder="Gana A / B / inconcluso; acción derivada." rows={4} />
        </Card>
      </Grid>
    </ToolShell>
  );
}
