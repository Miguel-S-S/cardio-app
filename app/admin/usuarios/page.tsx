import { Plus } from 'lucide-react'
import { Badge, Button, Card, PageHeader, Table } from '@/components/ui'

const usuarios = [
  { n: 'Admin del sistema', m: 'admin@ejemplo.com', r: 'Administrador', a: true },
  { n: 'Laura Méndez', m: 'lmendez@ejemplo.com', r: 'Profesional', a: true },
  { n: 'Martín Ríos', m: 'mrios@ejemplo.com', r: 'Profesional', a: true },
  { n: 'José Luis Saucedo', m: 'jsaucedo@ejemplo.com', r: 'Paciente', a: true },
  { n: 'Ana Sosa', m: 'asosa@ejemplo.com', r: 'Profesional', a: false },
]
export default function Page() {
  return (
    <>
      <PageHeader title="Usuarios" subtitle="Cuentas del sistema, roles y estado" actions={<Button><Plus size={15} /> Invitar usuario</Button>} />
      <Card>
        <Table head={['Nombre', 'Email', 'Rol', 'Estado', 'Acciones']}
          rows={usuarios.map((u) => [u.n, u.m, <Badge key="r" tone={u.r === 'Administrador' ? 'danger' : u.r === 'Profesional' ? 'primary' : 'neutral'}>{u.r}</Badge>,
            <Badge key="s" tone={u.a ? 'ok' : 'neutral'}>{u.a ? 'Activo' : 'Desactivado'}</Badge>,
            <div key="a" className="flex gap-2"><Button variant="secondary">Cambiar rol</Button><Button variant="secondary">{u.a ? 'Desactivar' : 'Activar'}</Button></div>])} />
      </Card>
    </>
  )
}
