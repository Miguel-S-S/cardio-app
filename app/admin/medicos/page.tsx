import { Plus } from 'lucide-react'
import { Avatar, Badge, Button, Card, PageHeader, Table } from '@/components/ui'
import { medicos } from '@/data/mock'

export default function Page() {
  return (
    <>
      <PageHeader title="Médicos" subtitle="Alta, edición y baja de profesionales" actions={<Button><Plus size={15} /> Nuevo médico</Button>} />
      <Card>
        <Table head={['Médico', 'Especialidades', 'Consultorio', 'Estado', 'Acciones']}
          rows={medicos.map((m) => [
            <div key="n" className="flex items-center gap-3"><Avatar name={m.nombre.replace(/Dra?\. /, '')} /><div><p className="font-medium">{m.nombre}</p><p className="text-xs text-muted">{m.mail}</p></div></div>,
            <div key="e" className="flex flex-wrap gap-1">{m.esp.map((e) => <Badge key={e}>{e}</Badge>)}</div>,
            m.clinica,
            <Badge key="s" tone={m.activo ? 'ok' : 'neutral'}>{m.activo ? 'Activo' : 'Inactivo'}</Badge>,
            <div key="a" className="flex gap-2"><Button variant="secondary">Editar</Button><Button variant="secondary">Agenda</Button></div>])} />
      </Card>
    </>
  )
}
