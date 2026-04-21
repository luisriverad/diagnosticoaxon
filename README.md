# AXON · Command Center

> **Tu empresa ya tiene los datos. Solo le falta el cerebro.**

Plataforma operativa del **Especialista en Management** para el **Paso 7** del pipeline AXON: diagnosticar, diseñar y validar el Sistema de Inteligencia Empresarial (SIE) del cliente antes de pasarlo al equipo técnico (Gabriel Newman).

---

## Qué incluye esta versión

**6 Modelos de diagnóstico** (pestañas)
1. Modelo de Negocio
2. Modelo Financiero
3. Modelo Comercial
4. Modelo Operativo
5. Modelo de Gestión de Recursos Humanos
6. Modelo de Calidad (KPIs)

**Toolbox Lean-Kaizen**

*Design Thinking (guía maestra a nivel proceso)*
- Empatizar: Entrevista de Empatía · Mapa de Empatía · JTBD · Gemba Walks
- Definir: 5W 2H · How Might We · Context Map
- Idear: SCAMPER · Lotus Blossom · Matriz Morfológica
- Prototipar: Paper Prototype Digital · Storyboard · MVP Canvas (Orden de Trabajo)
- Probar: User Testing · A/B Testing · Feedback Estructurado · Validación de Hipótesis

*Lean Kaizen adicionales*
- SIPOC · Jidoka · Kanban · Poka Yoke · Multi-Task · Keiretsu · Takt Time · Heijunka · Benchmark · 9 Mudas

Total: **27 herramientas + 6 modelos + dashboard**

---

## Stack

- **Vite** + **React 18**
- **React Router v6** (routing del lado del cliente)
- **localStorage** con hook `usePersistedState` — toda tu información queda guardada automáticamente en el navegador bajo el namespace `axon.cc.v1.*`
- Sin dependencias pesadas — sólo React, React DOM, React Router

---

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

Para build de producción:

```bash
npm run build
npm run preview
```

---

## Branding · AXON

- **Amarillo AXON:** `#f4c828`
- **Base:** Dark charcoal (`#1a1d20` / `#1f2225`)
- **Fuente:** Inter (cargada desde Google Fonts)
- **Tono:** directo, confiado, técnico sin ser frío, aspiracional sin ser cursi.

**La palabra CÓRTEX está prohibida.** No se usa en ningún texto.

Toda la paleta vive en `src/theme.js` — edítala ahí para cambios globales.

---

## Arquitectura

```
src/
├── main.jsx             # entry
├── App.jsx              # routing (<Routes>)
├── styles.css           # reset + scrollbar + tipografía base
├── theme.js             # paleta AXON + constantes de marca
├── components/          # componentes reutilizables
│   ├── Layout.jsx       # sidebar + main
│   ├── Sidebar.jsx      # navegación completa
│   ├── Logo.jsx
│   ├── ToolShell.jsx    # wrapper con header + footer para cada tool
│   ├── Card.jsx         # card con header amarillo
│   ├── Field.jsx        # TextInput, TextArea, Select, Checkbox, RepeatingList, ChecklistInputs
│   ├── DataTable.jsx    # tabla editable auto-persistente
│   ├── ModelPage.jsx    # shell genérico para los 6 modelos
│   └── Grid.jsx         # Grid / Row / Col helpers
├── hooks/
│   └── usePersistedState.js   # useState + localStorage
├── lib/
│   ├── nav.js                 # estructura del menú (modelos + toolbox)
│   └── modelContext.js        # campos de contexto compartidos por modelos
└── pages/
    ├── Dashboard.jsx
    ├── models/                # 6 páginas
    └── toolbox/
        ├── dt/                # 17 herramientas Design Thinking
        └── lean/              # 10 herramientas Lean
```

---

## Cómo extender en Cursor

**Añadir una herramienta nueva**
1. Crea `src/pages/toolbox/<categoria>/<NombreTool>.jsx`
2. Usa `<ToolShell>`, `<Card>`, y los componentes de `Field.jsx` — cualquier campo con `storageKey` único se persistirá solo.
3. Regístrala en `src/App.jsx` (import + `<Route />`)
4. Añádela a `src/lib/nav.js` para que aparezca en el sidebar.

**Añadir persistencia a cualquier componente**
```jsx
import { usePersistedState } from "../hooks/usePersistedState";
const [val, setVal] = usePersistedState("mi.llave.unica", "");
```

**Campos con persistencia automática (ya listos):**
- `<TextInput storageKey="..." label="..." />`
- `<TextArea  storageKey="..." label="..." rows={5} />`
- `<Select    storageKey="..." options={["a","b"]} />`
- `<Checkbox  storageKey="..." label="..." />`
- `<RepeatingList    storageKey="..." rows={6} />`
- `<ChecklistInputs  storageKey="..." rows={8} />`
- `<DataTable        storageKey="..." rows={10} columns={[...]} />`

**Limpiar todos los datos guardados (reset):**
Abre devtools → Application → Local Storage → elimina las llaves `axon.cc.v1.*`.
O bien en consola:
```js
Object.keys(localStorage).filter(k => k.startsWith("axon.cc.v1.")).forEach(k => localStorage.removeItem(k));
```

---

## Decisiones de diseño

- **Un solo archivo por herramienta** — cada tool es autosuficiente; fácil de copiar, pegar, exportar o versionar.
- **Sin UI libraries pesadas** — sólo React puro con estilos inline y algunas constantes. Cursor puede leer todo el código sin que tengas que entender una UI lib externa.
- **Bilingüe (ES principal / EN secundario)** — cada herramienta muestra el nombre en español con su equivalente en inglés en pequeñito, siguiendo el estándar de los 4 JSX que me pasaste.
- **Pipeline conceptual** — la app sigue la lógica del Paso 7 de AXON: primero diagnosticas (modelos), luego ideas y prototipas (toolbox), finalmente emites la Orden de Trabajo (MVP Canvas).

---

## Próximos pasos recomendados (para atacar en Cursor)

- Selector de cliente (multi-cliente) — hoy todo vive en un solo namespace. Añadir un dropdown de cliente y namespace dinámico (`axon.cc.v1.{clienteId}.*`).
- Exportación — botón por herramienta para exportar JSON o PDF de la plantilla llenada.
- Backend opcional — si vas a compartir con el equipo, reemplazar localStorage por Supabase / Firebase.
- Dashboard enriquecido — gráficas con Recharts o Chart.js para los KPIs del Modelo de Calidad.
- Integración Drive / Notion — para adjuntar evidencia de Gemba walks y entrevistas.

---

**AXON · info@axonb2b.ai**
Bosque de Ciruelos 120, Piso 8 · Bosques de las Lomas, 11700, CDMX
