import ToolShell from "../../../components/ToolShell";
import Card from "../../../components/Card";
import { TextInput, TextArea } from "../../../components/Field";
import { Grid } from "../../../components/Grid";
import DataTable from "../../../components/DataTable";
import { usePersistedState } from "../../../hooks/usePersistedState";
import { C } from "../../../theme";

const SLUG = "lean.takt";

function Calc() {
  const [tiempo, setTiempo] = usePersistedState(`${SLUG}.tiempo`, "");
  const [demanda, setDemanda] = usePersistedState(`${SLUG}.demanda`, "");
  const t = parseFloat(tiempo) || 0;
  const d = parseFloat(demanda) || 0;
  const takt = d > 0 ? (t / d).toFixed(2) : "—";

  const inputStyle = {
    background: C.inputBg,
    border: `1px solid ${C.borderFaint}`,
    borderRadius: 8,
    color: C.white,
    fontFamily: "'Inter', sans-serif",
    fontSize: 13.5,
    padding: "10px 12px",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, alignItems: "end" }}>
      <div>
        <div style={{ fontSize: 10.5, fontWeight: 700, color: C.yellow, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>
          Tiempo disponible (min)
        </div>
        <input value={tiempo} onChange={(e) => setTiempo(e.target.value)} placeholder="Ej. 480" style={inputStyle} />
      </div>
      <div>
        <div style={{ fontSize: 10.5, fontWeight: 700, color: C.yellow, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>
          Demanda (unidades)
        </div>
        <input value={demanda} onChange={(e) => setDemanda(e.target.value)} placeholder="Ej. 120" style={inputStyle} />
      </div>
      <div style={{ background: C.yellow, color: "#1a1d20", borderRadius: 8, padding: "14px 16px", textAlign: "center" }}>
        <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.7 }}>Takt Time</div>
        <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: "-0.03em" }}>{takt}</div>
        <div style={{ fontSize: 10.5, opacity: 0.7 }}>minutos por unidad</div>
      </div>
    </div>
  );
}

export default function TaktTime() {
  return (
    <ToolShell
      tag="Lean-Kaizen"
      title="Takt Time"
      subtitle="Análisis de tiempos y movimientos"
      intro="Ritmo al que debe trabajar el sistema para cumplir con la demanda del cliente. Si el cycle time supera al takt, el SIE debe alertar."
    >
      <Grid cols={2} gap={14} style={{ marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.proceso`} label="Proceso" />
        <TextInput storageKey={`${SLUG}.fecha`} label="Fecha" type="date" />
      </Grid>

      <Card title="Cálculo" subtitle="Takt = tiempo disponible / demanda" accent="yellow" style={{ marginBottom: 14 }}>
        <Calc />
      </Card>

      <Card title="Estaciones / pasos del proceso" subtitle="Cycle time per step" style={{ marginBottom: 14 }}>
        <DataTable
          storageKey={`${SLUG}.steps`}
          rows={10}
          columns={[
            { key: "n",      label: "#",          width: "60px" },
            { key: "paso",   label: "Paso",       width: "2fr" },
            { key: "cycle",  label: "Cycle time (min)", width: "1fr" },
            { key: "oee",    label: "OEE (%)",    width: "0.8fr" },
            { key: "resp",   label: "Responsable",width: "1.2fr" },
          ]}
        />
      </Card>

      <Card title="Cuellos de botella y decisiones" subtitle="Bottlenecks & decisions" accent="yellow">
        <TextArea storageKey={`${SLUG}.bottle`} placeholder="Pasos por encima del takt, acciones de rebalanceo." rows={6} />
      </Card>
    </ToolShell>
  );
}
