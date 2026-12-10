import { Banknote, Landmark, Plus, Wallet } from 'lucide-react'
import { Badge, Button, Card, Field, PageHeader, Stat, Table, inputCls } from '@/components/ui'

export default function Page() {
  return (
    <>
      <PageHeader title="Cobros" subtitle="Configurá cómo cobrás y revisá tus ingresos" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Ingresos del mes" value="$ 286.000" hint="+18 % vs. mes anterior" tone="ok" />
        <Stat label="Consultas pagas" value="14" />
        <Stat label="A revisar" value="2" hint="Transferencias con comprobante" tone="warn" />
        <Stat label="Pendientes de pago" value="3" hint="$ 54.000" />
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card title="Métodos de cobro" className="lg:col-span-1" action={<Button variant="secondary"><Plus size={14} /> Otro método</Button>}>
          <ul className="space-y-3">
            {[[Wallet, 'Mercado Pago', 'Cuenta conectada', true], [Landmark, 'Transferencia bancaria', 'Alias: laura.mendez.cardio', true], [Banknote, 'Efectivo en consultorio', 'Solo para citas presenciales', false]].map(([I, n, d, on]) => {
              const Icon = I as typeof Wallet
              return <li key={n as string} className="flex items-center gap-3 rounded-lg border border-line p-3"><Icon size={18} className="text-primary" /><div className="flex-1"><p className="text-sm font-medium">{n as string}</p><p className="text-xs text-muted">{d as string}</p></div><Badge tone={on ? 'ok' : 'neutral'}>{on ? 'Activo' : 'Inactivo'}</Badge></li>
            })}
          </ul>
          <div className="mt-4 space-y-3 border-t border-line pt-4">
            <p className="text-sm font-medium">Tarifas</p>
            {[['Consulta compleja por chat', '18.000'], ['Revisión de estudio', '12.000'], ['Cita de seguimiento', '25.000']].map(([n, v]) => (
              <Field key={n} label={n}><input className={inputCls} defaultValue={`$ ${v}`} /></Field>
            ))}
          </div>
        </Card>
        <Card title="Pagos recientes" className="lg:col-span-2">
          <Table head={['Paciente', 'Concepto', 'Monto', 'Método', 'Estado', '']} rows={[
            ['José Luis Saucedo', 'Consulta compleja', '$ 18.000', 'Mercado Pago', <Badge key="1" tone="warn">Pendiente</Badge>, ''],
            ['María Fernández', 'Revisión de estudio', '$ 12.000', 'Transferencia', <Badge key="2" tone="warn">Comprobante a revisar</Badge>, <Button key="b">Confirmar</Button>],
            ['Carlos Peralta', 'Cita de seguimiento', '$ 25.000', 'Mercado Pago', <Badge key="3" tone="ok">Aprobado</Badge>, ''],
            ['Ana Quiroga', 'Consulta compleja', '$ 18.000', 'Transferencia', <Badge key="4" tone="ok">Confirmado</Badge>, ''],
          ]} />
        </Card>
      </div>
    </>
  )
}
