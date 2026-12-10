import { GripVertical, Plus } from 'lucide-react'
import { Badge, Button, Card, Field, PageHeader, inputCls } from '@/components/ui'

const params = [
  ['Dolor en el pecho', 'Sí / No', '', true], ['Presión sistólica', 'Número', 'mmHg · 90–130', true], ['Presión diastólica', 'Número', 'mmHg · 60–85', true],
  ['Frecuencia cardíaca', 'Número', 'lpm · 50–100', false], ['Fuma o fumó', 'Sí / No', '', false], ['Nivel de estrés', 'Escala 1–10', '', false],
] as const

export default function Page() {
  return (
    <>
      <PageHeader title="Formularios" subtitle="Definí los parámetros que se preguntan y se registran" actions={<Button><Plus size={15} /> Nuevo formulario</Button>} />
      <div className="mb-4 flex gap-2"><Badge tone="primary">Motivo de consulta inicial</Badge><Badge>Seguimiento</Badge><Badge>Registro diario del paciente</Badge></div>
      <div className="grid gap-5 lg:grid-cols-3">
        <Card title="Motivo de consulta inicial · versión 3" className="lg:col-span-2" action={<Button variant="secondary">Publicar versión 4</Button>}>
          <ul className="space-y-2">
            {params.map(([n, t, u, req]) => (
              <li key={n} className="flex items-center gap-3 rounded-lg border border-line p-3">
                <GripVertical size={16} className="text-muted" />
                <div className="flex-1"><p className="text-sm font-medium">{n}</p><p className="text-xs text-muted">{t}{u && ` · ${u}`}</p></div>
                {req && <Badge tone="warn">Obligatorio</Badge>}
                <Button variant="ghost">Editar</Button>
              </li>
            ))}
          </ul>
          <Button variant="secondary" className="mt-3 w-full justify-center"><Plus size={15} /> Agregar parámetro</Button>
        </Card>
        <Card title="Nuevo parámetro">
          <div className="space-y-4">
            <Field label="Nombre"><input className={inputCls} placeholder="Ej.: Saturación de oxígeno" /></Field>
            <Field label="Descripción" hint="Se muestra al paciente como ayuda."><textarea rows={2} className={inputCls} /></Field>
            <Field label="Tipo"><select className={inputCls}><option>Número</option><option>Sí / No</option><option>Texto</option><option>Lista de opciones</option><option>Escala 1–10</option><option>Fecha</option></select></Field>
            <div className="grid grid-cols-3 gap-2"><Field label="Unidad"><input className={inputCls} placeholder="%" /></Field><Field label="Mínimo"><input className={inputCls} placeholder="95" /></Field><Field label="Máximo"><input className={inputCls} placeholder="100" /></Field></div>
            <p className="text-xs text-muted">Los valores fuera de rango generan una alerta y se grafican en el panel.</p>
            <Button className="w-full justify-center">Guardar parámetro</Button>
          </div>
        </Card>
      </div>
    </>
  )
}
