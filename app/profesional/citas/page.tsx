import { Plus } from 'lucide-react'
import { Badge, Button, Card, PageHeader, Table } from '@/components/ui'
import { citas, estadoTone } from '@/data/mock'

const agenda = [['Lunes', '09:00', '13:00'], ['Martes', '14:00', '19:00'], ['Miércoles', '09:00', '13:00'], ['Jueves', '14:00', '19:00'], ['Viernes', '09:00', '12:00']]

export default function Page() {
  return (
    <>
      <PageHeader title="Citas y agenda" subtitle="Tus turnos, las solicitudes de pacientes y tu disponibilidad" actions={<Button><Plus size={15} /> Nueva cita</Button>} />
      <div className="grid gap-5 lg:grid-cols-3">
        <Card title="Mis citas" className="lg:col-span-2">
          <Table head={['Horario', 'Paciente', 'Modalidad', 'Estado', '']}
            rows={citas.filter((c) => c.medico.includes('Méndez')).map((c) => [c.fecha, c.paciente, c.modalidad, <Badge key={c.id} tone={estadoTone[c.estado as keyof typeof estadoTone]}>{c.estado}</Badge>,
              c.estado === 'Solicitada' ? <div key="a" className="flex gap-2"><Button>Confirmar</Button><Button variant="secondary">Reprogramar</Button></div> : <Button key="a" variant="ghost">Ver</Button>])} />
        </Card>
        <Card title="Mi disponibilidad" action={<Button variant="secondary">Guardar</Button>}>
          <p className="mb-3 text-xs text-muted">Los pacientes solo ven los horarios libres dentro de estas franjas.</p>
          <div className="space-y-2">
            {agenda.map(([d, a, b]) => (
              <div key={d} className="flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked className="accent-[var(--primary)]" /><span className="w-24">{d}</span>
                <input type="time" defaultValue={a} className="rounded border border-line bg-surface-2 px-2 py-1 text-xs" /><span className="text-muted">a</span>
                <input type="time" defaultValue={b} className="rounded border border-line bg-surface-2 px-2 py-1 text-xs" />
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-line pt-3 text-sm">
            <p className="mb-1 font-medium">Duración del turno</p>
            <select className="w-full rounded border border-line bg-surface-2 px-2 py-1.5 text-sm"><option>30 minutos</option><option>20 minutos</option><option>45 minutos</option></select>
            <p className="mb-1 mt-3 font-medium">Días bloqueados</p>
            <div className="flex flex-wrap gap-2"><Badge>24 dic</Badge><Badge>31 dic</Badge><Button variant="ghost">+ Bloquear día</Button></div>
          </div>
        </Card>
      </div>
    </>
  )
}
