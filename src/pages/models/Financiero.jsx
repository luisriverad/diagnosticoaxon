import ModelPage from "../../components/ModelPage";
import { CONTEXT_FIELDS } from "../../lib/modelContext";

export default function Financiero() {
  return (
    <ModelPage
      slug="financiero"
      tag="Financiero"
      title="Modelo Financiero"
      intro="¿La empresa está generando valor económico o sólo rotación? Diagnóstico de salud financiera, disciplina de márgenes, flujo y estructura de capital."
      contextFields={CONTEXT_FIELDS}
      sections={[
        { key: "pnl",       title: "P&L / Estado de resultados",          hint: "Tendencia de ventas, COGS, margen bruto, gastos, utilidad neta.", rows: 5 },
        { key: "margenes",  title: "Márgenes",                             hint: "Margen bruto, operativo, EBITDA, neto. ¿Disciplina o deterioro?", rows: 4 },
        { key: "flujo",     title: "Flujo de efectivo",                    hint: "¿La empresa genera caja o la consume? Días de caja, conversión.", rows: 4 },
        { key: "capital",   title: "Capital de trabajo",                   hint: "CxC, CxP, inventarios, ciclo de conversión de efectivo.", rows: 4 },
        { key: "deuda",     title: "Estructura de deuda",                  hint: "Apalancamiento, costo financiero, plazos, covenants.", rows: 4 },
        { key: "kpis",      title: "KPIs financieros clave",               hint: "ROIC, ROE, CLV, CAC, LTV, payback period, unit economics.", rows: 4 },
        { key: "riesgos",   title: "Riesgos y alertas",                    hint: "Concentración, estacionalidad, exposición a tipo de cambio, etc.", rows: 4 },
      ]}
    />
  );
}
