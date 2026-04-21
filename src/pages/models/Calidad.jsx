import ModelPage from "../../components/ModelPage";
import { CONTEXT_FIELDS } from "../../lib/modelContext";

export default function Calidad() {
  return (
    <ModelPage
      slug="calidad"
      tag="Calidad"
      title="Calidad Total (KPIs)"
      intro="¿La empresa se mide o se acuerda? Aquí levantamos los KPIs reales, identificamos los huecos de medición y diseñamos el scorecard que AXON va a visualizar."
      contextFields={CONTEXT_FIELDS}
      sections={[
        { key: "kpis-actuales", title: "KPIs actuales",                   hint: "Lista de KPIs que hoy se usan y su nivel de confianza.", rows: 5 },
        { key: "huecos",        title: "Huecos de medición",              hint: "¿Qué NO se está midiendo y debería? ¿Qué se mide mal?", rows: 5 },
        { key: "scorecard",     title: "Scorecard propuesto",             hint: "Top 10-15 KPIs que el CEO necesita ver en dashboard diario.", rows: 5 },
        { key: "definiciones",  title: "Definiciones operativas",         hint: "Fórmula exacta, fuente del dato, frecuencia, responsable.", rows: 5 },
        { key: "alertas",       title: "Sistema de alertas / anticipación",hint: "Umbrales, señales tempranas, detección de desviaciones.", rows: 4 },
        { key: "ceremonias",    title: "Ceremonias de revisión",          hint: "¿Qué se revisa diario, semanal, mensual? ¿Quién, con quién?", rows: 4 },
      ]}
    />
  );
}
