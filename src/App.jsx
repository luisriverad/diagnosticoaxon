import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";

// Modelos
import Negocio from "./pages/models/Negocio";
import Financiero from "./pages/models/Financiero";
import Comercial from "./pages/models/Comercial";
import Operativo from "./pages/models/Operativo";
import RRHH from "./pages/models/RRHH";
import Calidad from "./pages/models/Calidad";

// Design Thinking — Empatizar
import EntrevistaEmpatia from "./pages/toolbox/dt/EntrevistaEmpatia";
import MapaEmpatia from "./pages/toolbox/dt/MapaEmpatia";
import JTBD from "./pages/toolbox/dt/JTBD";
import Gemba from "./pages/toolbox/dt/Gemba";
// Definir
import FiveW2H from "./pages/toolbox/dt/FiveW2H";
import HowMightWe from "./pages/toolbox/dt/HowMightWe";
import ContextMap from "./pages/toolbox/dt/ContextMap";
// Idear
import SCAMPER from "./pages/toolbox/dt/SCAMPER";
import LotusBlossom from "./pages/toolbox/dt/LotusBlossom";
import MatrizMorfologica from "./pages/toolbox/dt/MatrizMorfologica";
// Prototipar
import PaperPrototype from "./pages/toolbox/dt/PaperPrototype";
import Storyboard from "./pages/toolbox/dt/Storyboard";
import MVP from "./pages/toolbox/dt/MVP";
// Probar
import UserTesting from "./pages/toolbox/dt/UserTesting";
import ABTesting from "./pages/toolbox/dt/ABTesting";
import FeedbackEstructurado from "./pages/toolbox/dt/FeedbackEstructurado";
import ValidacionHipotesis from "./pages/toolbox/dt/ValidacionHipotesis";

// Lean-Kaizen
import SIPOC from "./pages/toolbox/lean/SIPOC";
import Jidoka from "./pages/toolbox/lean/Jidoka";
import Kanban from "./pages/toolbox/lean/Kanban";
import PokaYoke from "./pages/toolbox/lean/PokaYoke";
import MultiTask from "./pages/toolbox/lean/MultiTask";
import Keiretsu from "./pages/toolbox/lean/Keiretsu";
import TaktTime from "./pages/toolbox/lean/TaktTime";
import Heijunka from "./pages/toolbox/lean/Heijunka";
import Benchmark from "./pages/toolbox/lean/Benchmark";
import NueveMudas from "./pages/toolbox/lean/NueveMudas";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />

        {/* Modelos */}
        <Route path="/modelos/negocio" element={<Negocio />} />
        <Route path="/modelos/financiero" element={<Financiero />} />
        <Route path="/modelos/comercial" element={<Comercial />} />
        <Route path="/modelos/operativo" element={<Operativo />} />
        <Route path="/modelos/rrhh" element={<RRHH />} />
        <Route path="/modelos/calidad" element={<Calidad />} />

        {/* Design Thinking — Empatizar */}
        <Route path="/toolbox/empatizar/entrevista-empatia" element={<EntrevistaEmpatia />} />
        <Route path="/toolbox/empatizar/mapa-empatia" element={<MapaEmpatia />} />
        <Route path="/toolbox/empatizar/jtbd" element={<JTBD />} />
        <Route path="/toolbox/empatizar/gemba" element={<Gemba />} />
        {/* Definir */}
        <Route path="/toolbox/definir/5w2h" element={<FiveW2H />} />
        <Route path="/toolbox/definir/how-might-we" element={<HowMightWe />} />
        <Route path="/toolbox/definir/context-map" element={<ContextMap />} />
        {/* Idear */}
        <Route path="/toolbox/idear/scamper" element={<SCAMPER />} />
        <Route path="/toolbox/idear/lotus-blossom" element={<LotusBlossom />} />
        <Route path="/toolbox/idear/matriz-morfologica" element={<MatrizMorfologica />} />
        {/* Prototipar */}
        <Route path="/toolbox/prototipar/paper-prototype" element={<PaperPrototype />} />
        <Route path="/toolbox/prototipar/storyboard" element={<Storyboard />} />
        <Route path="/toolbox/prototipar/mvp" element={<MVP />} />
        {/* Probar */}
        <Route path="/toolbox/probar/user-testing" element={<UserTesting />} />
        <Route path="/toolbox/probar/ab-testing" element={<ABTesting />} />
        <Route path="/toolbox/probar/feedback-estructurado" element={<FeedbackEstructurado />} />
        <Route path="/toolbox/probar/validacion-hipotesis" element={<ValidacionHipotesis />} />

        {/* Lean-Kaizen */}
        <Route path="/toolbox/lean/sipoc" element={<SIPOC />} />
        <Route path="/toolbox/lean/jidoka" element={<Jidoka />} />
        <Route path="/toolbox/lean/kanban" element={<Kanban />} />
        <Route path="/toolbox/lean/poka-yoke" element={<PokaYoke />} />
        <Route path="/toolbox/lean/multi-task" element={<MultiTask />} />
        <Route path="/toolbox/lean/keiretsu" element={<Keiretsu />} />
        <Route path="/toolbox/lean/takt-time" element={<TaktTime />} />
        <Route path="/toolbox/lean/heijunka" element={<Heijunka />} />
        <Route path="/toolbox/lean/benchmark" element={<Benchmark />} />
        <Route path="/toolbox/lean/9-mudas" element={<NueveMudas />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
