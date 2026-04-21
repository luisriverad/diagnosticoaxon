import { C } from "../theme";
import { usePersistedState } from "../hooks/usePersistedState";

/**
 * Self-persisting data table.
 * Props:
 *  - storageKey: string (unique)
 *  - columns: [{ key, label, en, type: 'text'|'select'|'date', options?, width? }]
 *  - rows: number of rows to render
 */
export default function DataTable({ storageKey, columns, rows = 10 }) {
  const defaults = Array.from({ length: rows }, () => {
    const r = {};
    columns.forEach((c) => (r[c.key] = ""));
    return r;
  });
  const [data, set] = usePersistedState(storageKey, defaults);

  const update = (i, key, val) => {
    const next = [...data];
    while (next.length < rows) {
      const r = {};
      columns.forEach((c) => (r[c.key] = ""));
      next.push(r);
    }
    next[i] = { ...next[i], [key]: val };
    set(next);
  };

  const gridTemplate = columns.map((c) => c.width || "1fr").join(" ");

  const headerStyle = {
    background: C.yellow,
    color: "#1a1d20",
    fontWeight: 700,
    fontSize: 10.5,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    padding: "9px 10px",
    lineHeight: 1.3,
  };

  const cellInput = {
    background: "transparent",
    border: "none",
    color: C.white,
    fontFamily: "'Inter', sans-serif",
    fontSize: 12.5,
    padding: "8px 10px",
    width: "100%",
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        borderRadius: 10,
        overflow: "hidden",
        border: `1px solid ${C.borderLight}`,
        background: C.cardBg,
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: gridTemplate }}>
        {columns.map((c, i) => (
          <div
            key={c.key}
            style={{
              ...headerStyle,
              borderLeft: i > 0 ? `1px solid rgba(26,29,32,0.2)` : "none",
            }}
          >
            {c.label}
            {c.en && <span style={{ opacity: 0.7, fontWeight: 500, textTransform: "none", fontSize: 9.5, marginLeft: 4 }}>({c.en})</span>}
          </div>
        ))}
      </div>
      {Array.from({ length: rows }, (_, i) => (
        <div
          key={i}
          style={{
            display: "grid",
            gridTemplateColumns: gridTemplate,
            borderTop: `1px solid ${C.borderFaint}`,
          }}
        >
          {columns.map((c, j) => {
            const v = (data[i] && data[i][c.key]) || "";
            const cellBorder = { borderLeft: j > 0 ? `1px solid ${C.borderFaint}` : "none" };
            if (c.type === "select") {
              return (
                <div key={c.key} style={cellBorder}>
                  <select
                    value={v}
                    onChange={(e) => update(i, c.key, e.target.value)}
                    style={{
                      ...cellInput,
                      appearance: "none",
                      cursor: "pointer",
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg width='8' height='5' viewBox='0 0 8 5' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L4 4L7 1' stroke='%23f4c828' stroke-width='1.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 8px center",
                      paddingRight: 22,
                    }}
                  >
                    <option value="" style={{ background: C.dark }}>
                      —
                    </option>
                    {(c.options || []).map((o) => (
                      <option key={o} value={o} style={{ background: C.dark }}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
              );
            }
            if (c.type === "date") {
              return (
                <div key={c.key} style={cellBorder}>
                  <input type="date" value={v} onChange={(e) => update(i, c.key, e.target.value)} style={{ ...cellInput, fontSize: 11.5 }} />
                </div>
              );
            }
            return (
              <div key={c.key} style={cellBorder}>
                <input
                  value={v}
                  onChange={(e) => update(i, c.key, e.target.value)}
                  placeholder={c.placeholder || ""}
                  style={cellInput}
                />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
