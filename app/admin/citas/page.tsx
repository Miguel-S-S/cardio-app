import { Plus } from 'lucide-react'
import { Badge, Button, Card, PageHeader, Table } from '@/components/ui'
import { citas, estadoTone } from '@/data/mock'

export default function Page() {
  return (
    <>
      <PageHeader title="Citas" subtitle="Todas las citas y solicitudes de todos los médicos" actions={<Button><Plus size={15} /> Nueva cita</Button>} />
      <div className="mb-4 flex flex-wrap gap-2">
        {['Todas', 'Solicitadas', 'Confirmadas', 'Reprogramadas', 'Realizadas', 'Canceladas'].map((f, i) => (
          <Badge key={f} tone={i === 0 ? 'primary' : 'neutral'}>{f}</Badge>
        ))}
      </div>
      <Card>
        <Table head={['Horario', 'Médico', 'Paciente', 'Modalidad', 'Estado', 'Acciones']}
          rows={citas.map((c) => [c.fecha, c.medico, c.paciente, c.modalidad, <Badge key={c.id} tone={estadoTone[c.estado as keyof typeof estadoTone]}>{c.estado}</Badge>,
            <div key="a" className="flex gap-2"><Button variant="secondary">Editar</Button><Button variant="danger">Cancelar</Button></div>])} />
      </Card>
    </>
  )
}
