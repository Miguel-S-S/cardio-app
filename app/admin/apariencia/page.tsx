'use client'

import { Bars, Gauge, Sparkline } from '@/components/charts'
import { Badge, Button, Card, PageHeader } from '@/components/ui'
import { defaults as base, useAppearance } from '@/lib/appearance'

const colores = ['#2563eb', '#0f766e', '#7c3aed', '#e11d48', '#ea580c', '#0891b2']

export default function Page() {
  const [cfg, apply] = useAppearance()
  const reset = () => apply(base)
  const opt = (on: boolean) => `rounded-lg border px-3 py-2 text-sm font-medium ${on ? 'border-primary bg-primary-soft text-primary' : 'border-line hover:bg-surface-2'}`

  return (
    <>
      <PageHeader title="Apariencia" subtitle="Los cambios se ven en vivo en todo el sistema" actions={<Button variant="secondary" onClick={reset}>Restablecer</Button>} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Opciones">
          <div className="space-y-6">
            <div>
              <p className="mb-2 text-sm font-medium">Tema</p>
              <div className="flex gap-2">
                {(['light', 'dark', 'system'] as const).map((t) => <button key={t} className={opt(cfg.theme === t)} onClick={() => apply({ ...cfg, theme: t })}>{{ light: 'Claro', dark: 'Oscuro', system: 'Según el dispositivo' }[t]}</button>)}
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium">Color principal</p>
              <div className="flex gap-3">
                {colores.map((c) => <button key={c} aria-label={c} onClick={() => apply({ ...cfg, primary: c })} style={{ background: c }} className={`h-9 w-9 rounded-full ring-offset-2 ring-offset-[var(--surface)] ${cfg.primary === c ? 'ring-2 ring-[var(--ink)]' : ''}`} />)}
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium">Densidad</p>
              <div className="flex gap-2">
                {(['comfortable', 'compact'] as const).map((d) => <button key={d} className={opt(cfg.density === d)} onClick={() => apply({ ...cfg, density: d })}>{d === 'comfortable' ? 'Cómoda' : 'Compacta'}</button>)}
              </div>
            </div>
            <p className="text-xs text-muted">En v2 también se configuran: logo, nombre del consultorio, tipografía, paleta de los gráficos y membrete de impresión. Aquí se guarda solo en este navegador.</p>
          </div>
        </Card>
        <Card title="Vista previa">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2"><Badge tone="primary">Confirmada</Badge><Badge tone="ok">Realizada</Badge><Badge tone="warn">Pendiente</Badge><Badge tone="danger">Cancelada</Badge></div>
            <div className="flex gap-2"><Button>Acción principal</Button><Button variant="secondary">Secundaria</Button></div>
            <div className="grid grid-cols-3 items-end gap-3 rounded-lg border border-line bg-surface-2 p-3">
              <div className="h-20"><Sparkline data={[3, 5, 4, 7, 6, 9, 8]} /></div>
              <Gauge value={128} min={80} max={200} unit="mmHg" label="Sistólica" ranges={[[130, 'var(--ok)'], [160, 'var(--warn)'], [999, 'var(--danger)']]} />
              <div className="h-20"><Bars data={[4, 7, 5, 9]} labels={['L', 'M', 'X', 'J']} /></div>
            </div>
          </div>
        </Card>
      </div>
    </>
  )
}
