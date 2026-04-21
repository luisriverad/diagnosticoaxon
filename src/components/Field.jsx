import { C } from "../theme";
import { usePersistedState } from "../hooks/usePersistedState";

const baseInput = {
  width: "100%",
  background: C.inputBg,
  border: `1px solid ${C.borderFaint}`,
  borderRadius: 8,
  color: C.white,
  fontFamily: "'Inter', sans-serif",
  fontSize: 13.5,
  lineHeight: 1.55,
  padding: "10px 12px",
  outline: "none",
  boxSizing: "border-box",
  transition: "border-color 0.15s, background 0.15s",
};

function focusOn(e) {
  e.target.style.borderColor = C.yellow;
  e.target.style.background = "#2f3338";
}
function focusOff(e) {
  e.target.style.borderColor = C.borderFaint;
  e.target.style.background = C.inputBg;
}

export function Label({ children, hint }) {
  return (
    <div style={{ marginBottom: 6, display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
      <span style={{ fontSize: 10.5, fontWeight: 700, color: C.yellow, letterSpacing: "0.12em", textTransform: "uppercase" }}>
        {children}
      </span>
      {hint && <span style={{ fontSize: 10.5, color: C.textFaint, fontStyle: "italic" }}>{hint}</span>}
    </div>
  );
}

export function TextInput({ storageKey, placeholder, label, hint, type = "text" }) {
  const [v, set] = usePersistedState(storageKey, "");
  return (
    <div>
      {label && <Label hint={hint}>{label}</Label>}
      <input
        type={type}
        value={v}
        placeholder={placeholder}
        onChange={(e) => set(e.target.value)}
        onFocus={focusOn}
        onBlur={focusOff}
        style={baseInput}
      />
    </div>
  );
}

export function TextArea({ storageKey, placeholder, label, hint, rows = 4, minHeight }) {
  const [v, set] = usePersistedState(storageKey, "");
  return (
    <div>
      {label && <Label hint={hint}>{label}</Label>}
      <textarea
        value={v}
        rows={rows}
        placeholder={placeholder}
        onChange={(e) => set(e.target.value)}
        onFocus={focusOn}
        onBlur={focusOff}
        style={{ ...baseInput, resize: "vertical", minHeight: minHeight || rows * 22 + 22 }}
      />
    </div>
  );
}

export function Select({ storageKey, label, hint, options = [], placeholder = "—" }) {
  const [v, set] = usePersistedState(storageKey, "");
  return (
    <div>
      {label && <Label hint={hint}>{label}</Label>}
      <select
        value={v}
        onChange={(e) => set(e.target.value)}
        onFocus={focusOn}
        onBlur={focusOff}
        style={{
          ...baseInput,
          cursor: "pointer",
          appearance: "none",
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='8' height='5' viewBox='0 0 8 5' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L4 4L7 1' stroke='%23f4c828' stroke-width='1.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
          paddingRight: 28,
        }}
      >
        <option value="" style={{ background: C.dark }}>
          {placeholder}
        </option>
        {options.map((opt) =>
          typeof opt === "string" ? (
            <option key={opt} value={opt} style={{ background: C.dark }}>
              {opt}
            </option>
          ) : (
            <option key={opt.value} value={opt.value} style={{ background: C.dark }}>
              {opt.label}
            </option>
          )
        )}
      </select>
    </div>
  );
}

export function Checkbox({ storageKey, label }) {
  const [checked, set] = usePersistedState(storageKey, false);
  return (
    <button
      onClick={() => set(!checked)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: "transparent",
        border: "none",
        padding: "6px 0",
        cursor: "pointer",
        textAlign: "left",
        width: "100%",
      }}
    >
      <span
        style={{
          width: 18,
          height: 18,
          minWidth: 18,
          borderRadius: 4,
          border: `2px solid ${checked ? C.yellow : "rgba(244,200,40,0.4)"}`,
          background: checked ? C.yellow : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.15s",
        }}
      >
        {checked && (
          <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
            <path d="M3 7.5L5.5 10L11 4" stroke="#1a1d20" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <span
        style={{
          color: checked ? C.textSoft : C.text,
          fontSize: 13,
          textDecoration: checked ? "line-through" : "none",
          opacity: checked ? 0.65 : 1,
        }}
      >
        {label}
      </span>
    </button>
  );
}

/** List of persisted free-text rows. */
export function RepeatingList({ storageKey, rows = 6, placeholderPrefix = "Elemento" }) {
  const [items, set] = usePersistedState(storageKey, Array.from({ length: rows }, () => ""));
  const update = (i, val) => {
    const next = [...items];
    while (next.length < rows) next.push("");
    next[i] = val;
    set(next);
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              width: 22,
              height: 22,
              minWidth: 22,
              borderRadius: 999,
              background: C.yellowSoft,
              color: C.yellow,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 10,
              fontWeight: 700,
            }}
          >
            {i + 1}
          </span>
          <input
            value={items[i] || ""}
            onChange={(e) => update(i, e.target.value)}
            placeholder={`${placeholderPrefix} ${i + 1}`}
            onFocus={focusOn}
            onBlur={focusOff}
            style={baseInput}
          />
        </div>
      ))}
    </div>
  );
}

/** Styled list of checkbox items persisted as array of {text, done}. */
export function ChecklistInputs({ storageKey, rows = 6, placeholderPrefix = "Tarea" }) {
  const [items, set] = usePersistedState(
    storageKey,
    Array.from({ length: rows }, () => ({ text: "", done: false }))
  );
  const update = (i, patch) => {
    const next = [...items];
    while (next.length < rows) next.push({ text: "", done: false });
    next[i] = { ...next[i], ...patch };
    set(next);
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {Array.from({ length: rows }, (_, i) => {
        const item = items[i] || { text: "", done: false };
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "4px 0",
              borderBottom: i < rows - 1 ? `1px solid ${C.borderFaint}` : "none",
            }}
          >
            <button
              onClick={() => update(i, { done: !item.done })}
              style={{
                width: 18,
                height: 18,
                minWidth: 18,
                borderRadius: 4,
                border: `2px solid ${item.done ? C.yellow : "rgba(244,200,40,0.4)"}`,
                background: item.done ? C.yellow : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                padding: 0,
              }}
            >
              {item.done && (
                <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7.5L5.5 10L11 4" stroke="#1a1d20" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
            <input
              value={item.text}
              onChange={(e) => update(i, { text: e.target.value })}
              placeholder={`${placeholderPrefix} ${i + 1}`}
              onFocus={focusOn}
              onBlur={focusOff}
              style={{
                ...baseInput,
                border: "none",
                background: "transparent",
                textDecoration: item.done ? "line-through" : "none",
                opacity: item.done ? 0.5 : 1,
                padding: "8px 4px",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

export const inputStyles = { baseInput, focusOn, focusOff };
