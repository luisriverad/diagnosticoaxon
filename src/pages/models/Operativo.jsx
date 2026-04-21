import ModelPage from "../../components/ModelPage";
import { CONTEXT_FIELDS } from "../../lib/modelContext";

export default function Operativo() {
  return (
    <ModelPage
      slug="operativo"
      tag="Modelo 4 · Operativo"
      title="Revisión del Modelo Operativo"
      subtitle="Operations Model Review"
      intro="¿La operación está diseñada o se hizo sola por inercia? Aquí revisamos procesos, flujos, sistemas y los puntos donde la empresa pierde tiempo, dinero y energía."
      contextFields={CONTEXT_FIELDS}
      sections={[
        { key: "cadena",        title: "Cadena de valor",                 en: "Value chain",         hint: "De insumo a cliente — pasos críticos y cuellos de botella.", rows: 5 },
        { key: "procesos",      title: "Procesos core",                   en: "Core processes",      hint: "Cuáles son los 3-5 procesos críticos. ¿Están documentados?", rows: 4 },
        { key: "sistemas",      title: "Sistemas y herramientas actuales",en: "Current systems",     hint: "Excel, CRM, ERP, Drive, WhatsApp, RRHH, inventarios, propios. ¿Qué se conectará con AXON?", rows: 5 },
        { key: "datos",         title: "Datos y fuentes",                 en: "Data & sources",      hint: "Dónde viven los datos, qué tan limpios están, quién los posee.", rows: 4 },
        { key: "mudas",         title: "Mudas / desperdicios observados", en: "Wastes observed",     hint: "Sobreproducción, espera, transporte, exceso de proceso, inventario, movimiento, defectos, talento, comunicación excesiva.", rows: 5 },
        { key: "indicadores",   title: "Indicadores operativos",          en: "Ops indicators",      hint: "Lead time, takt time, OTIF, calidad, productividad.", rows: 4 },
      ]}
    />
  );
}
