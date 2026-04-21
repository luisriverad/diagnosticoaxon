// Estructura oficial de navegación de AXON Command Center.
// 6 modelos (Paso 7) + Toolbox Lean-Kaizen (Design Thinking + otras herramientas).

export const MODELS = [
  { id: "negocio",    path: "/modelos/negocio",    label: "Modelo de Negocio",       en: "Business Model" },
  { id: "financiero", path: "/modelos/financiero", label: "Modelo Financiero",       en: "Financial Model" },
  { id: "comercial",  path: "/modelos/comercial",  label: "Modelo Comercial",        en: "Commercial Model" },
  { id: "operativo",  path: "/modelos/operativo",  label: "Modelo Operativo",        en: "Operations Model" },
  { id: "rrhh",       path: "/modelos/rrhh",       label: "Modelo Gestión RH",       en: "HR Model" },
  { id: "calidad",    path: "/modelos/calidad",    label: "Modelo de Calidad (KPIs)",en: "Quality Model" },
];

export const DT_STAGES = [
  {
    id: "empathize",
    label: "EMPATIZAR",
    en: "Empathize",
    tools: [
      { id: "entrevista-empatia", path: "/toolbox/empatizar/entrevista-empatia", label: "Entrevista de Empatía", en: "Empathy Interview" },
      { id: "mapa-empatia",       path: "/toolbox/empatizar/mapa-empatia",       label: "Mapa de Empatía",       en: "Empathy Map" },
      { id: "jtbd",               path: "/toolbox/empatizar/jtbd",               label: "JTBD",                   en: "Jobs To Be Done" },
      { id: "gemba",              path: "/toolbox/empatizar/gemba",              label: "Gemba Walks",           en: "Gemba Walks" },
    ],
  },
  {
    id: "define",
    label: "DEFINIR",
    en: "Define",
    tools: [
      { id: "5w2h",         path: "/toolbox/definir/5w2h",         label: "5W 2H",         en: "5W 2H" },
      { id: "how-might-we", path: "/toolbox/definir/how-might-we", label: "How Might We",  en: "How Might We" },
      { id: "context-map",  path: "/toolbox/definir/context-map",  label: "Context Map",   en: "Context Map" },
    ],
  },
  {
    id: "ideate",
    label: "IDEAR",
    en: "Ideate",
    tools: [
      { id: "scamper",             path: "/toolbox/idear/scamper",             label: "SCAMPER",               en: "SCAMPER" },
      { id: "lotus-blossom",       path: "/toolbox/idear/lotus-blossom",       label: "Lotus Blossom",         en: "Lotus Blossom" },
      { id: "matriz-morfologica",  path: "/toolbox/idear/matriz-morfologica",  label: "Matriz Morfológica",    en: "Morphological Matrix" },
    ],
  },
  {
    id: "prototype",
    label: "PROTOTIPAR",
    en: "Prototype",
    tools: [
      { id: "paper-prototype", path: "/toolbox/prototipar/paper-prototype", label: "Paper Prototype Digital", en: "Paper Prototype" },
      { id: "storyboard",      path: "/toolbox/prototipar/storyboard",      label: "Storyboard",              en: "Storyboard" },
      { id: "mvp",             path: "/toolbox/prototipar/mvp",             label: "MVP Canvas",              en: "MVP Canvas (OT)" },
    ],
  },
  {
    id: "test",
    label: "PROBAR",
    en: "Test",
    tools: [
      { id: "user-testing",         path: "/toolbox/probar/user-testing",         label: "User Testing",         en: "User Testing" },
      { id: "ab-testing",           path: "/toolbox/probar/ab-testing",           label: "A/B Testing",          en: "A/B Testing" },
      { id: "feedback-estructurado",path: "/toolbox/probar/feedback-estructurado",label: "Feedback Estructurado",en: "Structured Feedback" },
      { id: "validacion-hipotesis", path: "/toolbox/probar/validacion-hipotesis", label: "Validación de Hipótesis", en: "Hypothesis Validation" },
    ],
  },
];

export const LEAN_TOOLS = [
  { id: "sipoc",      path: "/toolbox/lean/sipoc",      label: "SIPOC",         en: "SIPOC" },
  { id: "jidoka",     path: "/toolbox/lean/jidoka",     label: "Jidoka",        en: "Jidoka" },
  { id: "kanban",     path: "/toolbox/lean/kanban",     label: "Kanban",        en: "Kanban" },
  { id: "poka-yoke",  path: "/toolbox/lean/poka-yoke",  label: "Poka Yoke",     en: "Poka Yoke" },
  { id: "multi-task", path: "/toolbox/lean/multi-task", label: "Multi-Task",    en: "Multi-Task" },
  { id: "keiretsu",   path: "/toolbox/lean/keiretsu",   label: "Keiretsu",      en: "Keiretsu" },
  { id: "takt-time",  path: "/toolbox/lean/takt-time",  label: "Takt Time",     en: "Takt Time" },
  { id: "heijunka",   path: "/toolbox/lean/heijunka",   label: "Heijunka",      en: "Heijunka" },
  { id: "benchmark",  path: "/toolbox/lean/benchmark",  label: "Benchmark",     en: "Benchmark" },
  { id: "9-mudas",    path: "/toolbox/lean/9-mudas",    label: "9 Mudas",       en: "9 Wastes" },
];
