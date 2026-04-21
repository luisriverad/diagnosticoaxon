import ModelPage from "../../components/ModelPage";
import { CONTEXT_FIELDS } from "../../lib/modelContext";

export default function Comercial() {
  return (
    <ModelPage
      slug="comercial"
      tag="Modelo 3 · Comercial"
      title="Revisión del Modelo Comercial"
      subtitle="Commercial Model Review"
      intro="¿La máquina de ventas es predecible? ¿Cómo fluye del lead al contrato, y del contrato al cobro? Diagnóstico de pipeline, cuota, territorio y disciplina comercial."
      contextFields={CONTEXT_FIELDS}
      sections={[
        { key: "pipeline",      title: "Pipeline comercial",               en: "Sales pipeline",      hint: "Etapas, conversión por etapa, volumen, velocidad, valor promedio.", rows: 5 },
        { key: "segmentacion",  title: "Segmentación comercial",           en: "Segmentation",        hint: "¿Cómo está dividido el mercado? ¿Territorios, verticales, cuentas clave?", rows: 4 },
        { key: "mix",           title: "Mix de productos / servicios",     en: "Product mix",         hint: "Concentración, pareto, productos ancla vs. complementarios.", rows: 4 },
        { key: "precios",       title: "Política de precios",              en: "Pricing",             hint: "¿Cómo se fija precio? ¿Hay descuentos sin control?", rows: 4 },
        { key: "canales",       title: "Canales de venta",                 en: "Sales channels",      hint: "Directo, indirecto, digital, distribuidores. Conflictos de canal.", rows: 4 },
        { key: "equipo",        title: "Equipo y compensación",            en: "Sales team",          hint: "Estructura, cuota, plan de comisiones, rotación.", rows: 4 },
        { key: "postventa",     title: "Postventa y renovación",           en: "Post-sales",          hint: "Onboarding, éxito del cliente, churn, upsell, cross-sell.", rows: 4 },
      ]}
    />
  );
}
