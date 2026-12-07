// Gráficos SVG livianos para las maquetas. En v2 se reemplazan por ECharts con los mismos datos.

export function Sparkline({ data, color = 'var(--chart-1)', height = 56, fill = true }: { data: number[]; color?: string; height?: number; fill?: boolean }) {
  const w = 300
  const min = Math.min(...data), max = Math.max(...data)
  const span = max - min || 1
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, height - 4 - ((v - min) / span) * (height - 10)])
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" className="h-full w-full" role="img" aria-label="Evolución">
      {fill && <path d={`${line} L${w},${height} L0,${height} Z`} fill={color} opacity="0.14" />}
      <path d={line} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function Gauge({ value, min, max, unit, label, ranges }: { value: number; min: number; max: number; unit: string; label: string; ranges: [number, string][] }) {
  const r = 52, c = Math.PI * r
  const pct = Math.min(1, Math.max(0, (value - min) / (max - min)))
  const color = ranges.find(([upTo]) => value <= upTo)?.[1] ?? ranges[ranges.length - 1][1]
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 130 78" className="w-full max-w-[170px]" role="img" aria-label={`${label}: ${value} ${unit}`}>
        <path d="M13,68 A52,52 0 0 1 117,68" fill="none" stroke="var(--line)" strokeWidth="11" strokeLinecap="round" />
        <path d="M13,68 A52,52 0 0 1 117,68" fill="none" stroke={color} strokeWidth="11" strokeLinecap="round" strokeDasharray={`${c * pct} ${c}`} />
        <text x="65" y="60" textAnchor="middle" className="fill-[var(--ink)]" fontSize="22" fontWeight="600">{value}</text>
        <text x="65" y="74" textAnchor="middle" className="fill-[var(--muted)]" fontSize="9">{unit}</text>
      </svg>
      <p className="-mt-1 text-xs text-muted">{label}</p>
    </div>
  )
}

export function Bars({ data, labels, color = 'var(--chart-1)' }: { data: number[]; labels: string[]; color?: string }) {
  const max = Math.max(...data) || 1
  return (
    <div className="flex h-full items-end gap-2" role="img" aria-label="Barras">
      {data.map((v, i) => (
        <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
          <div className="w-full rounded-t" style={{ height: `${(v / max) * 100}%`, background: color, opacity: 0.85 }} title={`${labels[i]}: ${v}`} />
          <span className="text-[10px] text-muted">{labels[i]}</span>
        </div>
      ))}
    </div>
  )
}

export function Ring({ pct, label, color = 'var(--chart-3)' }: { pct: number; label: string; color?: string }) {
  const r = 34, c = 2 * Math.PI * r
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 90 90" className="w-24" role="img" aria-label={`${label}: ${pct}%`}>
        <circle cx="45" cy="45" r={r} fill="none" stroke="var(--line)" strokeWidth="9" />
        <circle cx="45" cy="45" r={r} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeDasharray={`${c * pct / 100} ${c}`} transform="rotate(-90 45 45)" />
        <text x="45" y="50" textAnchor="middle" fontSize="16" fontWeight="600" className="fill-[var(--ink)]">{pct}%</text>
      </svg>
      <p className="text-xs text-muted">{label}</p>
    </div>
  )
}
