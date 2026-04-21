// Estructura oficial de navegación de AXON Command Center.
// 6 modelos de diagnóstico + Toolbox Lean-Kaizen (Design Thinking + otras herramientas).

export const MODELS = [
  { id: "negocio",    path: "/modelos/negocio",    label: "Modelo de Negocio" },
  { id: "financiero", path: "/modelos/financiero", label: "Modelo Financiero" },
  { id: "comercial",  path: "/modelos/comercial",  label: "Modelo Comercial" },
  { id: "operativo",  path: "/modelos/operativo",  label: "Modelo Operativo" },
  { id: "rrhh",       path: "/modelos/rrhh",       label: "Gestión de Recursos Humanos" },
  { id: "calidad",    path: "/modelos/calidad",    label: "Calidad Total (KPIs)" },
];

export const DT_STAGES = [
  {
    id: "empathize",
    label: "EMPATIZAR",
    tools: [
      { id: "entrevista-empatia", path: "/toolbox/empatizar/entrevista-empatia", label: "Entrevista de Empatía" },
      { id: "mapa-empatia",       path: "/toolbox/empatizar/mapa-empatia",       label: "Mapa de Empatía" },
      { id: "jtbd",               path: "/toolbox/empatizar/jtbd",               label: "JTBD" },
      { id: "gemba",              path: "/toolbox/empatizar/gemba",              label: "Gemba Walks" },
    ],
  },
  {
    id: "define",
    label: "DEFINIR",
    tools: [
      { id: "5w2h",         path: "/toolbox/definir/5w2h",         label: "5W 2H" },
      { id: "how-might-we", path: "/toolbox/definir/how-might-we", label: "How Might We" },
      { id: "context-map",  path: "/toolbox/definir/context-map",  label: "Context Map" },
    ],
  },
  {
    id: "ideate",
    label: "IDEAR",
    tools: [
      { id: "scamper",             path: "/toolbox/idear/scamper",             label: "SCAMPER" },
      { id: "lotus-blossom",       path: "/toolbox/idear/lotus-blossom",       label: "Lotus Blossom" },
      { id: "matriz-morfologica",  path: "/toolbox/idear/matriz-morfologica",  label: "Matriz Morfológica" },
    ],
  },
  {
    id: "prototype",
    label: "PROTOTIPAR",
    tools: [
      { id: "paper-prototype", path: "/toolbox/prototipar/paper-prototype", label: "Paper Prototype Digital" },
      { id: "storyboard",      path: "/toolbox/prototipar/storyboard",      label: "Storyboard" },
      { id: "mvp",             path: "/toolbox/prototipar/mvp",             label: "MVP Canvas" },
    ],
  },
  {
    id: "test",
    label: "PROBAR",
    tools: [
      { id: "user-testing",         path: "/toolbox/probar/user-testing",         label: "User Testing" },
      { id: "ab-testing",           path: "/toolbox/probar/ab-testing",           label: "A/B Testing" },
      { id: "feedback-estructurado",path: "/toolbox/probar/feedback-estructurado",label: "Feedback Estructurado" },
      { id: "validacion-hipotesis", path: "/toolbox/probar/validacion-hipotesis", label: "Validación de Hipótesis" },
    ],
  },
];

export const LEAN_TOOLS = [
  { id: "sipoc",      path: "/toolbox/lean/sipoc",      label: "SIPOC" },
  { id: "jidoka",     path: "/toolbox/lean/jidoka",     label: "Jidoka" },
  { id: "kanban",     path: "/toolbox/lean/kanban",     label: "Kanban" },
  { id: "poka-yoke",  path: "/toolbox/lean/poka-yoke",  label: "Poka Yoke" },
  { id: "multi-task", path: "/toolbox/lean/multi-task", label: "Multi-Task" },
  { id: "keiretsu",   path: "/toolbox/lean/keiretsu",   label: "Keiretsu" },
  { id: "takt-time",  path: "/toolbox/lean/takt-time",  label: "Takt Time" },
  { id: "heijunka",   path: "/toolbox/lean/heijunka",   label: "Heijunka" },
  { id: "benchmark",  path: "/toolbox/lean/benchmark",  label: "Benchmark" },
  { id: "9-mudas",    path: "/toolbox/lean/9-mudas",    label: "9 Mudas" },
];
