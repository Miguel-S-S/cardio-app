import { Download, Eye, FileText, Paperclip, Printer } from 'lucide-react'
import { Sparkline } from '@/components/charts'
import { Avatar, Badge, Button, Card, PageHeader } from '@/components/ui'
import { pacientes, presion, pulso } from '@/data/mock'

export default function Page() {
  return (
    <>
      <PageHeader title="Pacientes" subtitle="Historia clínica, estudios y evolución" actions={<><Button variant="secondary"><Printer size={15} /> Imprimir historia</Button><Button>Nueva consulta</Button></>} />
      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        <Card title="Mis pacientes">
          <ul className="-m-2 space-y-1">
            {pacientes.map((p, i) => (
              <li key={p.id} className={`flex items-center gap-3 rounded-lg p-2 ${i === 0 ? 'bg-primary-soft' : 'hover:bg-surface-2'}`}>
                <Avatar name={p.nombre} /><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{p.nombre}</p><p className="text-xs text-muted">DNI {p.dni}</p></div>
                {p.alerta && <span className="h-2 w-2 rounded-full bg-danger" title="Alerta" />}
              </li>
            ))}
          </ul>
        </Card>

        <div className="space-y-5">
          <Card>
            <div className="flex flex-wrap items-center gap-4">
              <Avatar name="José Luis Saucedo" size={52} />
              <div className="flex-1"><h2 className="text-xl font-semibold">Saucedo, José Luis</h2><p className="text-sm text-muted">46 años · DNI 30.898.197 · jsaucedo@ejemplo.com</p></div>
              <Badge tone="danger">Presión fuera de rango</Badge>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div><p className="mb-1 text-xs uppercase tracking-wide text-muted">Presión sistólica</p><div className="h-16"><Sparkline data={presion} /></div></div>
              <div><p className="mb-1 text-xs uppercase tracking-wide text-muted">Frecuencia cardíaca</p><div className="h-16"><Sparkline data={pulso} color="var(--chart-2)" /></div></div>
            </div>
          </Card>

          <div className="grid gap-5 xl:grid-cols-3">
            <Card title="Línea de tiempo" className="xl:col-span-2">
              <ol className="relative space-y-5 border-l border-line pl-5">
                {[
                  ['7 dic 2026', 'Consulta presencial', 'Control de presión', ['Mala alimentación', 'Sedentarismo'], 'Reducir sal. Caminar 30 min por día.'],
                  ['5 dic 2026', 'Estudio', 'ECG de reposo cargado por el paciente', [], ''],
                  ['20 nov 2026', 'Consulta por chat · simple', 'Duda sobre horario de la medicación', [], 'Se respondió sin costo.'],
                ].map(([f, t, d, tags, ind]) => (
                  <li key={String(f)} className="relative">
                    <span className="absolute -left-[26px] top-1 h-2.5 w-2.5 rounded-full bg-primary" />
                    <p className="text-xs text-muted">{f} · {t}</p><p className="text-sm font-medium">{d}</p>
                    {(tags as string[]).length > 0 && <div className="mt-1 flex flex-wrap gap-1">{(tags as string[]).map((x) => <Badge key={x}>{x}</Badge>)}</div>}
                    {ind && <p className="mt-1 rounded-lg bg-surface-2 p-2 text-sm italic">{ind}</p>}
                  </li>
                ))}
              </ol>
            </Card>
            <Card title="Estudios" action={<Button variant="secondary"><Paperclip size={14} /> Adjuntar</Button>}>
              <ul className="space-y-2">
                {[['ECG de reposo', '5 dic 2026'], ['Laboratorio', '20 nov 2026'], ['Ecocardiograma', '2 oct 2026']].map(([n, f]) => (
                  <li key={n} className="flex items-center gap-2 rounded-lg border border-line p-2 text-sm"><FileText size={16} className="text-muted" /><div className="flex-1"><p className="font-medium">{n}</p><p className="text-xs text-muted">{f}</p></div><Eye size={15} className="text-muted" /><Download size={15} className="text-muted" /></li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </>
  )
}
