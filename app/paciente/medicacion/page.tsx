import { Check } from 'lucide-react'
import { Badge, Card } from '@/components/ui'
import { Ring } from '@/components/charts'
import { medicacion } from '@/data/mock'

export default function Page() {
  return (
    <>
      <h1 className="text-xl font-semibold">Mi medicación</h1>
      <Card title="Hoy"><ul className="space-y-3">
        {medicacion.map((m) => (
          <li key={m.hora} className="flex items-center gap-3 rounded-lg border border-line p-3">
            <span className="text-lg font-semibold tabular-nums">{m.hora}</span>
            <div className="flex-1"><p className="text-sm font-medium">{m.droga}</p><p className="text-xs text-muted">{m.nota}</p></div>
            {m.estado === 'tomada' ? <Badge tone="ok"><Check size={12} /> Tomada</Badge> : <button className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-fg">Ya la tomé</button>}
          </li>
        ))}
      </ul></Card>
      <Card title="Esta semana"><div className="flex justify-center"><Ring pct={87} label="Tomas cumplidas" /></div></Card>
      <p className="text-center text-xs text-muted">Es un recordatorio de tu tratamiento. No reemplaza la receta médica.</p>
    </>
  )
}
