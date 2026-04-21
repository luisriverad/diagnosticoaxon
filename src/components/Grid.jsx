export function Grid({ cols = 2, gap = 16, children, style = {} }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: typeof cols === "number" ? `repeat(${cols}, 1fr)` : cols,
        gap,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Row({ gap = 12, children, style = {} }) {
  return <div style={{ display: "flex", gap, ...style }}>{children}</div>;
}

export function Col({ gap = 12, children, style = {} }) {
  return <div style={{ display: "flex", flexDirection: "column", gap, ...style }}>{children}</div>;
}
