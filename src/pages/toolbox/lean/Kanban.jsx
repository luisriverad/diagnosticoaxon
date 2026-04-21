import { useState } from "react";
import ToolShell from "../../../components/ToolShell";
import { TextInput } from "../../../components/Field";
import { usePersistedState } from "../../../hooks/usePersistedState";
import { C } from "../../../theme";

const SLUG = "lean.kanban";

const LANES = [
  { id: "backlog", label: "Backlog",       en: "Backlog" },
  { id: "wip",     label: "En proceso",    en: "In progress" },
  { id: "review",  label: "Revisión",      en: "Review" },
  { id: "done",    label: "Listo",         en: "Done" },
];

function Column({ id, label, en }) {
  const [items, set] = usePersistedState(`${SLUG}.${id}`, []);
  const [draft, setDraft] = useState("");
  const add = () => {
    if (!draft.trim()) return;
    set([...items, { id: Date.now(), text: draft.trim() }]);
    setDraft("");
  };
  const remove = (cardId) => set(items.filter((c) => c.id !== cardId));
  const moveTo = (cardId, targetLane) => {
    const card = items.find((c) => c.id === cardId);
    if (!card) return;
    const raw = localStorage.getItem(`axon.cc.v1.${SLUG}.${targetLane}`);
    const targetItems = raw ? JSON.parse(raw) : [];
    localStorage.setItem(`axon.cc.v1.${SLUG}.${targetLane}`, JSON.stringify([...targetItems, card]));
    set(items.filter((c) => c.id !== cardId));
    window.location.reload();
  };

  return (
    <div style={{ background: C.cardBg, border: `1px solid ${C.borderLight}`, borderRadius: 12, display: "flex", flexDirection: "column", minHeight: 520 }}>
      <div style={{ background: C.yellow, color: "#1a1d20", padding: "10px 14px", fontWeight: 800, fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", display: "flex", justifyContent: "space-between" }}>
        <span>{label}</span>
        <span style={{ opacity: 0.7, fontSize: 10 }}>{items.length}</span>
      </div>
      <div style={{ padding: 10, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        {items.map((card) => (
          <div key={card.id} style={{ background: C.inputBg, border: `1px solid ${C.borderFaint}`, borderRadius: 8, padding: "10px 12px", fontSize: 12.5, color: C.white }}>
            <div style={{ marginBottom: 8 }}>{card.text}</div>
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
              {LANES.filter((l) => l.id !== id).map((l) => (
                <button key={l.id} onClick={() => moveTo(card.id, l.id)} style={{ fontSize: 10, padding: "3px 8px", borderRadius: 999, border: `1px solid ${C.borderLight}`, background: "transparent", color: C.yellow, cursor: "pointer" }}>
                  → {l.label}
                </button>
              ))}
              <button onClick={() => remove(card.id)} style={{ fontSize: 10, padding: "3px 8px", borderRadius: 999, border: `1px solid rgba(239,68,68,0.4)`, background: "transparent", color: "#ef4444", cursor: "pointer", marginLeft: "auto" }}>
                ×
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ padding: 10, borderTop: `1px solid ${C.borderFaint}`, display: "flex", gap: 6 }}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="+ Nueva tarjeta"
          style={{ flex: 1, background: C.inputBg, border: `1px solid ${C.borderFaint}`, borderRadius: 6, color: C.white, padding: "6px 10px", fontSize: 12, outline: "none" }}
        />
        <button onClick={add} style={{ background: C.yellow, color: "#1a1d20", border: "none", borderRadius: 6, padding: "6px 10px", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>+</button>
      </div>
    </div>
  );
}

export default function Kanban() {
  return (
    <ToolShell
      tag="Lean-Kaizen"
      title="Kanban"
      subtitle="Apoyos visuales · flujo de trabajo"
      intro="Tablero ligero para controlar el flujo del Paso 7 — qué está pendiente, qué avanza, qué necesita revisión y qué ya quedó. Cada columna persiste en tu navegador."
      maxWidth={1280}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 16 }}>
        <TextInput storageKey={`${SLUG}.meta.cliente`} label="Cliente" />
        <TextInput storageKey={`${SLUG}.meta.sprint`} label="Sprint / Fase" placeholder="Ej. Maqueta Inicial — sem 2" />
        <TextInput storageKey={`${SLUG}.meta.fecha`} label="Fecha" type="date" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: `repeat(${LANES.length}, 1fr)`, gap: 14 }}>
        {LANES.map((l) => (
          <Column key={l.id} id={l.id} label={l.label} en={l.en} />
        ))}
      </div>
    </ToolShell>
  );
}
