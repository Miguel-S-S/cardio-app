import { Badge, Card } from '@/components/ui'

const horas = ['09:00', '09:30', '10:30', '11:00', '16:00', '16:30']
export default function Page() {
  return (
    <>
      <h1 className="text-xl font-semibold">Sacar un turno</h1>
      <Card title="1. Elegí un médico">
        <div className="space-y-2">
          {[['Dra. Laura Méndez', 'Cardiología clínica · Prevención', true], ['Dr. Martín Ríos', 'Arritmias · Electrofisiología', false]].map(([n, e, on]) => (
            <div key={n as string} className={`rounded-lg border p-3 ${on ? 'border-primary bg-primary-soft' : 'border-line'}`}><p className="text-sm font-medium">{n as string}</p><p className="text-xs text-muted">{e as string}</p></div>
          ))}
        </div>
      </Card>
      <Card title="2. Horarios libres · martes 9 de diciembre">
        <div className="grid grid-cols-3 gap-2">{horas.map((h, i) => <button key={h} className={`rounded-lg border py-2.5 text-sm font-medium ${i === 2 ? 'border-primary bg-primary text-primary-fg' : 'border-line bg-surface'}`}>{h}</button>)}</div>
        <div className="mt-3 flex gap-2"><Badge tone="primary">Presencial</Badge><Badge>Videollamada</Badge></div>
        <button className="mt-4 w-full rounded-lg bg-primary py-3 text-sm font-semibold text-primary-fg">Solicitar turno</button>
      </Card>
      <Card title="Mis citas">
        <ul className="divide-y divide-line text-sm"><li className="flex justify-between py-2"><span>Lun 8 dic · 10:00</span><Badge tone="primary">Confirmada</Badge></li><li className="flex justify-between py-2"><span>Vie 5 dic · 16:00</span><Badge tone="ok">Realizada</Badge></li></ul>
      </Card>
    </>
  )
}
