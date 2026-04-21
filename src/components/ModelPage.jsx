import ToolShell from "./ToolShell";
import Card from "./Card";
import { TextArea, TextInput } from "./Field";
import { Grid } from "./Grid";
import { C } from "../theme";

/**
 * Generic Model diagnostic page.
 * Each of the 6 models reuses this shell with a unique storage prefix + sections.
 */
export default function ModelPage({ slug, title, subtitle, tag, intro, sections, contextFields }) {
  return (
    <ToolShell tag={tag} title={title} subtitle={subtitle} intro={intro} maxWidth={1180}>
      {/* Context header */}
      {contextFields && (
        <Card title="Contexto del cliente" subtitle="Client context" accent="yellow" style={{ marginBottom: 18 }}>
          <Grid cols={3} gap={14}>
            {contextFields.map((f) => (
              <TextInput key={f.key} storageKey={`model.${slug}.ctx.${f.key}`} label={f.label} hint={f.hint} placeholder={f.placeholder} />
            ))}
          </Grid>
        </Card>
      )}

      {/* Sections */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {sections.map((sec) => (
          <Card key={sec.key} title={sec.title} subtitle={sec.en}>
            {sec.hint && (
              <p style={{ color: C.textDim, fontSize: 12, margin: "0 0 10px", fontStyle: "italic" }}>{sec.hint}</p>
            )}
            <TextArea
              storageKey={`model.${slug}.${sec.key}`}
              placeholder={sec.placeholder || "Escribe tus hallazgos, observaciones, hipótesis..."}
              rows={sec.rows || 5}
            />
          </Card>
        ))}
      </div>

      {/* Verdict */}
      <Card title="Veredicto del especialista" subtitle="Scale-up vs. Turnaround · decisión final" accent="yellow" style={{ marginTop: 18 }}>
        <TextArea
          storageKey={`model.${slug}.verdict`}
          placeholder="¿Qué tipo de diagnóstico arroja este modelo? ¿Cómo pondera en el mix general?"
          rows={4}
        />
      </Card>
    </ToolShell>
  );
}
