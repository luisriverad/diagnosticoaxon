import ModelPage from "../../components/ModelPage";
import { CONTEXT_FIELDS } from "../../lib/modelContext";

export default function Operativo() {
  return (
    <ModelPage
      slug="operativo"
      tag="Operativo"
      title="Modelo Operativo"
      intro="¿La operación está diseñada o se hizo sola por inercia? Aquí revisamos procesos, flujos, sistemas y los puntos donde la empresa pierde tiempo, dinero y energía."
      contextFields={CONTEXT_FIELDS}
      sections={[
        { key: "cadena",        title: "Cadena de valor",                 hint: "De insumo a cliente — pasos críticos y cuellos de botella.", rows: 5 },
        { key: "procesos",      title: "Procesos core",                   hint: "Cuáles son los 3-5 procesos críticos. ¿Están documentados?", rows: 4 },
        { key: "sistemas",      title: "Sistemas y herramientas actuales",hint: "Excel, CRM, ERP, Drive, WhatsApp, RRHH, inventarios, propios. ¿Qué se conectará con AXON?", rows: 5 },
        { key: "datos",         title: "Datos y fuentes",                 hint: "Dónde viven los datos, qué tan limpios están, quién los posee.", rows: 4 },
        { key: "mudas",         title: "Mudas / desperdicios observados", hint: "Sobreproducción, espera, transporte, exceso de proceso, inventario, movimiento, defectos, talento, comunicación excesiva.", rows: 5 },
        { key: "indicadores",   title: "Indicadores operativos",          hint: "Lead time, takt time, OTIF, calidad, productividad.", rows: 4 },
      ]}
    />
  );
}
