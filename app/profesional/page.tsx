import { Plus, SlidersHorizontal } from 'lucide-react'
import { Bars, Gauge, Ring, Sparkline } from '@/components/charts'
import { Badge, Button, PageHeader } from '@/components/ui'
import { consultasSemana, dias, peso, presion, pulso } from '@/data/mock'

const ok = [[130, 'var(--ok)'], [160, 'var(--warn)'], [999, 'var(--danger)']] as [number, string][]

function Widget({ title, children, className = '' }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-card border border-line bg-surface ${className}`}>
      <div className="flex items-center justify-between px-4 pt-3"><h3 className="text-xs font-medium uppercase tracking-wide text-muted">{title}</h3><SlidersHorizontal size={13} className="text-muted" /></div>
      <div className="p-4 pt-2">{children}</div>
    </div>
  )
}
function Big({ value, unit, tone }: { value: string; unit: string; tone: string }) {
  return <p className="text-4xl font-semibold tabular-nums" style={{ color: tone }}>{value}<span className="ml-1 text-sm font-normal text-muted">{unit}</span></p>
}

export default function Page() {
  return (
    <>
      <PageHeader title="Inicio" subtitle="Panel del consultorio · últimos 30 días" actions={<><Button variant="secondary">Editar panel</Button><Button><Plus size={15} /> Agregar gráfico</Button></>} />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Widget title="Consultas sin responder"><Big value="3" unit="pend." tone="var(--warn)" /></Widget>
        <Widget title="Citas de hoy"><Big value="5" unit="turnos" tone="var(--primary)" /></Widget>
        <Widget title="Ingresos del mes"><Big value="$ 286.000" unit="" tone="var(--ok)" /></Widget>
        <Widget title="Pacientes con alerta"><Big value="2" unit="pac." tone="var(--danger)" /></Widget>

        <Widget title="Presión sistólica (promedio)" className="lg:col-span-2">
          <div className="flex items-center gap-4"><div className="h-24 flex-1"><Sparkline data={presion} /></div><Gauge value={141} min={80} max={200} unit="mmHg" label="Último valor" ranges={ok} /></div>
        </Widget>
        <Widget title="Frecuencia cardíaca" className="lg:col-span-2">
          <div className="flex items-center gap-4"><div className="h-24 flex-1"><Sparkline data={pulso} color="var(--chart-2)" /></div><Gauge value={81} min={40} max={140} unit="lpm" label="Último valor" ranges={[[100, 'var(--ok)'], [120, 'var(--warn)'], [999, 'var(--danger)']]} /></div>
        </Widget>

        <Widget title="Consultas por día" className="lg:col-span-2"><div className="h-36"><Bars data={consultasSemana} labels={dias} /></div></Widget>
        <Widget title="Peso (kg)"><div className="h-28"><Sparkline data={peso} color="var(--chart-3)" /></div><p className="mt-1 text-xs text-muted">−2,1 kg en 12 semanas</p></Widget>
        <Widget title="Adherencia a medicación"><div className="flex justify-center"><Ring pct={87} label="Tomas cumplidas" /></div></Widget>

        <Widget title="Estudios cargados recientemente" className="lg:col-span-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {[['ECG de reposo', 'J. L. Saucedo', '5 dic'], ['Ecocardiograma', 'M. Fernández', '2 dic'], ['Holter 24 h', 'C. Peralta', '28 nov']].map(([t, p, d]) => (
              <div key={t} className="flex items-center justify-between rounded-lg border border-line bg-surface-2 p-3"><div><p className="text-sm font-medium">{t}</p><p className="text-xs text-muted">{p}</p></div><Badge>{d}</Badge></div>
            ))}
          </div>
        </Widget>
      </div>
    </>
  )
}
