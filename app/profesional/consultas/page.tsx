import { Paperclip, Send } from 'lucide-react'
import { Avatar, Badge, Button, Card, PageHeader } from '@/components/ui'
import { hilos } from '@/data/mock'

export default function Page() {
  return (
    <>
      <PageHeader title="Consultas" subtitle="Consultas a distancia de tus pacientes" />
      <div className="grid gap-5 lg:grid-cols-[300px_1fr_320px]">
        <Card title="Bandeja">
          <ul className="-m-2 divide-y divide-line">
            {hilos.map((h, i) => (
              <li key={h.id} className={`flex gap-3 rounded-lg p-3 ${i === 0 ? 'bg-primary-soft' : ''}`}>
                <Avatar name={h.paciente} />
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between text-sm"><p className="truncate font-medium">{h.paciente}</p><span className="text-xs text-muted">{h.hora}</span></div>
                  <p className="truncate text-xs text-muted">{h.asunto}</p>
                  <div className="mt-1 flex items-center justify-between"><Badge tone={h.tono}>{h.estado}</Badge>{h.nuevo > 0 && <span className="rounded-full bg-accent px-1.5 text-[10px] font-semibold text-white">{h.nuevo}</span>}</div>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="José Luis Saucedo · Mareos al levantarme" action={<div className="flex gap-2"><Button variant="secondary">Es simple</Button><Button>Es compleja · fijar monto</Button></div>}>
          <div className="flex h-[420px] flex-col">
            <div className="flex-1 space-y-3 overflow-y-auto">
              <p className="max-w-[80%] rounded-2xl rounded-bl-sm bg-surface-2 px-4 py-2 text-sm">Doctora, desde hace tres días me mareo al levantarme de la cama. Adjunto mis últimas presiones.<span className="mt-1 block text-[10px] text-muted">09:38</span></p>
              <p className="max-w-[80%] rounded-2xl rounded-bl-sm bg-surface-2 px-4 py-2 text-sm">📎 presiones_semana.pdf<span className="mt-1 block text-[10px] text-muted">09:41</span></p>
              <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-4 py-2 text-sm text-primary-fg">Gracias, José. Veo valores variables. Lo reviso con tu historia y te respondo.<span className="mt-1 block text-[10px] opacity-70">09:50 ✓✓</span></p>
              <p className="mx-auto w-fit rounded-full bg-warn-soft px-3 py-1 text-xs text-warn">Clasificada como compleja · $ 18.000 · esperando pago del paciente</p>
            </div>
            <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
              <button aria-label="Adjuntar" className="rounded-lg p-2 text-muted hover:bg-surface-2"><Paperclip size={18} /></button>
              <input placeholder="Escribí una respuesta (se habilita al confirmarse el pago)" className="flex-1 rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm outline-none" />
              <Button><Send size={15} /></Button>
            </div>
          </div>
        </Card>

        <Card title="Historia clínica" action={<Badge tone="danger">Alerta</Badge>}>
          <dl className="space-y-3 text-sm">
            <div><dt className="text-xs text-muted">Paciente</dt><dd>José Luis Saucedo · 46 años · DNI 30.898.197</dd></div>
            <div><dt className="text-xs text-muted">Antecedentes</dt><dd className="mt-1 flex flex-wrap gap-1"><Badge>Hipertensión</Badge><Badge>Sedentarismo</Badge><Badge>Colesterol alto</Badge></dd></div>
            <div><dt className="text-xs text-muted">Medicación actual</dt><dd>Enalapril 10 mg · Atorvastatina 20 mg</dd></div>
            <div><dt className="text-xs text-muted">Última consulta</dt><dd>7 dic · Control de presión</dd></div>
            <div><dt className="text-xs text-muted">Últimos registros</dt><dd>Presión 145/92 · Pulso 88 · Peso 82,1 kg</dd></div>
            <div><dt className="text-xs text-muted">Estudios</dt><dd>ECG de reposo (5 dic) · Laboratorio (20 nov)</dd></div>
          </dl>
          <Button variant="secondary" className="mt-4 w-full justify-center">Abrir historia completa</Button>
        </Card>
      </div>
    </>
  )
}
