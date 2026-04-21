import ModelPage from "../../components/ModelPage";
import { CONTEXT_FIELDS } from "../../lib/modelContext";

export default function Financiero() {
  return (
    <ModelPage
      slug="financiero"
      tag="Modelo 2 · Financiero"
      title="Revisión del Modelo Financiero"
      subtitle="Financial Model Review"
      intro="¿La empresa está generando valor económico o sólo rotación? Diagnóstico de salud financiera, disciplina de márgenes, flujo y estructura de capital."
      contextFields={CONTEXT_FIELDS}
      sections={[
        { key: "pnl",       title: "P&L / Estado de resultados",          en: "P&L",                   hint: "Tendencia de ventas, COGS, margen bruto, gastos, utilidad neta.", rows: 5 },
        { key: "margenes",  title: "Márgenes",                             en: "Margins",              hint: "Margen bruto, operativo, EBITDA, neto. ¿Disciplina o deterioro?", rows: 4 },
        { key: "flujo",     title: "Flujo de efectivo",                    en: "Cash flow",            hint: "¿La empresa genera caja o la consume? Días de caja, conversión.", rows: 4 },
        { key: "capital",   title: "Capital de trabajo",                   en: "Working capital",      hint: "CxC, CxP, inventarios, ciclo de conversión de efectivo.", rows: 4 },
        { key: "deuda",     title: "Estructura de deuda",                  en: "Debt structure",       hint: "Apalancamiento, costo financiero, plazos, covenants.", rows: 4 },
        { key: "kpis",      title: "KPIs financieros clave",               en: "Financial KPIs",       hint: "ROIC, ROE, CLV, CAC, LTV, payback period, unit economics.", rows: 4 },
        { key: "riesgos",   title: "Riesgos y alertas",                    en: "Financial risks",      hint: "Concentración, estacionalidad, exposición a tipo de cambio, etc.", rows: 4 },
      ]}
    />
  );
}
