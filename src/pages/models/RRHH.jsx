import ModelPage from "../../components/ModelPage";
import { CONTEXT_FIELDS } from "../../lib/modelContext";

export default function RRHH() {
  return (
    <ModelPage
      slug="rrhh"
      tag="Recursos Humanos"
      title="Gestión del Recurso Humano"
      intro="¿La gente está bien puesta, bien medida y bien motivada? Diagnóstico de organigrama, cultura, desempeño y accountability — el insumo clave para cualquier SIE que quiera responsabilizar."
      contextFields={CONTEXT_FIELDS}
      sections={[
        { key: "organigrama",   title: "Organigrama y roles",             hint: "¿El organigrama refleja la realidad? ¿Hay roles duplicados o vacíos?", rows: 5 },
        { key: "accountability",title: "Accountability / RACI actual",    hint: "¿Cada resultado tiene un dueño claro? ¿Quién responde por qué KPI?", rows: 5 },
        { key: "desempeno",     title: "Evaluación de desempeño",         hint: "¿Cómo se mide? ¿Hay consecuencia al buen/mal desempeño?", rows: 4 },
        { key: "compensacion",  title: "Compensación e incentivos",       hint: "Salario fijo, variable, bonos, equity. Alineación con KPIs.", rows: 4 },
        { key: "cultura",       title: "Cultura y clima",                 hint: "¿Se habla con la verdad? ¿Hay miedo? ¿Hay candor?", rows: 4 },
        { key: "talento",       title: "Atracción y retención",           hint: "Rotación, tiempo de contratación, ramp-up, sucesión.", rows: 4 },
        { key: "capacitacion",  title: "Capacitación y desarrollo",       hint: "¿Hay plan de carrera? ¿Cómo se transfiere conocimiento?", rows: 4 },
      ]}
    />
  );
}
