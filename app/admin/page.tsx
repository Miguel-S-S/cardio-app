import { Bars } from '@/components/charts'
import { Badge, Card, PageHeader, Stat, Table } from '@/components/ui'
import { citas, consultasSemana, dias, estadoTone } from '@/data/mock'

export default function AdminInicio() {
  return (
    <>
      <PageHeader title="Inicio" subtitle="Resumen general del sistema" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Médicos activos" value="2" hint="1 inactivo" />
        <Stat label="Pacientes" value="148" hint="+12 este mes" tone="ok" />
        <Stat label="Citas esta semana" value="36" hint="5 por confirmar" tone="warn" />
        <Stat label="Cobros del mes" value="$ 418.000" hint="3 transferencias a revisar" tone="warn" />
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card title="Consultas por día" className="lg:col-span-1"><div className="h-40"><Bars data={consultasSemana} labels={dias} /></div></Card>
        <Card title="Últimas citas" className="lg:col-span-2">
          <Table head={['Horario', 'Médico', 'Paciente', 'Estado']} rows={citas.slice(0, 4).map((c) => [c.fecha, c.medico, c.paciente, <Badge key={c.id} tone={estadoTone[c.estado as keyof typeof estadoTone]}>{c.estado}</Badge>])} />
        </Card>
      </div>
    </>
  )
}
