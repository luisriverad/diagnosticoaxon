import ModelPage from "../../components/ModelPage";
import { CONTEXT_FIELDS } from "../../lib/modelContext";

export default function RRHH() {
  return (
    <ModelPage
      slug="rrhh"
      tag="Modelo 5 · RH"
      title="Revisión del Modelo de Gestión del Recurso Humano"
      subtitle="HR Management Model Review"
      intro="¿La gente está bien puesta, bien medida y bien motivada? Diagnóstico de organigrama, cultura, desempeño y accountability — el insumo clave para cualquier SIE que quiera responsabilizar."
      contextFields={CONTEXT_FIELDS}
      sections={[
        { key: "organigrama",   title: "Organigrama y roles",             en: "Org chart & roles",   hint: "¿El organigrama refleja la realidad? ¿Hay roles duplicados o vacíos?", rows: 5 },
        { key: "accountability",title: "Accountability / RACI actual",    en: "Accountability",      hint: "¿Cada resultado tiene un dueño claro? ¿Quién responde por qué KPI?", rows: 5 },
        { key: "desempeno",     title: "Evaluación de desempeño",         en: "Performance",         hint: "¿Cómo se mide? ¿Hay consecuencia al buen/mal desempeño?", rows: 4 },
        { key: "compensacion",  title: "Compensación e incentivos",       en: "Compensation",        hint: "Salario fijo, variable, bonos, equity. Alineación con KPIs.", rows: 4 },
        { key: "cultura",       title: "Cultura y clima",                 en: "Culture & climate",   hint: "¿Se habla con la verdad? ¿Hay miedo? ¿Hay candor?", rows: 4 },
        { key: "talento",       title: "Atracción y retención",           en: "Talent",              hint: "Rotación, tiempo de contratación, ramp-up, sucesión.", rows: 4 },
        { key: "capacitacion",  title: "Capacitación y desarrollo",       en: "Training",            hint: "¿Hay plan de carrera? ¿Cómo se transfiere conocimiento?", rows: 4 },
      ]}
    />
  );
}
