import ModelPage from "../../components/ModelPage";
import { CONTEXT_FIELDS } from "../../lib/modelContext";

export default function Negocio() {
  return (
    <ModelPage
      slug="negocio"
      tag="Negocio"
      title="Modelo de Negocio"
      intro="¿Cómo gana dinero la empresa? ¿Qué propuesta de valor entrega, a quién y a cambio de qué? Aquí diagnosticamos si el motor del negocio está sano o si necesita reconstrucción."
      contextFields={CONTEXT_FIELDS}
      sections={[
        { key: "propuesta",      title: "Propuesta de valor",             hint: "¿Qué problema resuelve? ¿Por qué le compran a esta empresa y no a otra?", rows: 5 },
        { key: "segmentos",      title: "Segmentos de cliente",           hint: "¿A quién le vende? ¿Están claramente delimitados?", rows: 4 },
        { key: "canales",        title: "Canales",                        hint: "¿Cómo llega al cliente? ¿Directo, distribuidor, digital?", rows: 4 },
        { key: "relaciones",     title: "Relación con el cliente",        hint: "¿Transaccional, consultiva, self-service, comunidad?", rows: 4 },
        { key: "ingresos",       title: "Fuentes de ingreso",             hint: "¿Cuántas líneas? ¿Recurrente vs. transaccional? ¿Concentración?", rows: 4 },
        { key: "recursos",       title: "Recursos clave",                 hint: "Humanos, físicos, intelectuales, financieros que sostienen el negocio.", rows: 4 },
        { key: "actividades",    title: "Actividades clave",              hint: "¿Qué hace la empresa todos los días que le da ventaja?", rows: 4 },
        { key: "alianzas",       title: "Socios y alianzas",              hint: "Proveedores, aliados estratégicos, dependencias críticas.", rows: 4 },
        { key: "costos",         title: "Estructura de costos",           hint: "Dónde se va el dinero. ¿Fijos vs. variables? ¿Cuellos de costo?", rows: 4 },
      ]}
    />
  );
}
