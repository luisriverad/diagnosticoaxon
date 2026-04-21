import ModelPage from "../../components/ModelPage";
import { CONTEXT_FIELDS } from "../../lib/modelContext";

export default function Calidad() {
  return (
    <ModelPage
      slug="calidad"
      tag="Modelo 6 · Calidad"
      title="Revisión del Modelo de Calidad Total (KPIs)"
      subtitle="Total Quality Model Review"
      intro="¿La empresa se mide o se acuerda? Aquí levantamos los KPIs reales, identificamos los huecos de medición y diseñamos el scorecard que AXON va a visualizar."
      contextFields={CONTEXT_FIELDS}
      sections={[
        { key: "kpis-actuales", title: "KPIs actuales",                   en: "Current KPIs",        hint: "Lista de KPIs que hoy se usan y su nivel de confianza.", rows: 5 },
        { key: "huecos",        title: "Huecos de medición",              en: "Measurement gaps",    hint: "¿Qué NO se está midiendo y debería? ¿Qué se mide mal?", rows: 5 },
        { key: "scorecard",     title: "Scorecard propuesto",             en: "Proposed scorecard",  hint: "Top 10-15 KPIs que el CEO necesita ver en dashboard diario.", rows: 5 },
        { key: "definiciones",  title: "Definiciones operativas",         en: "Operational definitions", hint: "Fórmula exacta, fuente del dato, frecuencia, responsable.", rows: 5 },
        { key: "alertas",       title: "Sistema de alertas / anticipación",en: "Alerts",             hint: "Umbrales, señales tempranas, detección de desviaciones.", rows: 4 },
        { key: "ceremonias",    title: "Ceremonias de revisión",          en: "Review cadence",      hint: "¿Qué se revisa diario, semanal, mensual? ¿Quién, con quién?", rows: 4 },
      ]}
    />
  );
}
