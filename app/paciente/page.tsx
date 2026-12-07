import Link from 'next/link'
import { CalendarClock, MessageCircle, Pill, Upload } from 'lucide-react'
import { Badge, Card } from '@/components/ui'

export default function Page() {
  return (
    <>
      <div><p className="text-sm text-muted">Hola,</p><h1 className="text-2xl font-semibold">José Luis</h1></div>
      <Card title="Próxima cita"><div className="flex items-center gap-3"><CalendarClock className="text-primary" /><div><p className="font-medium">Lunes 8 de diciembre · 10:00</p><p className="text-sm text-muted">Dra. Laura Méndez · Presencial</p></div></div><Badge tone="primary">Confirmada</Badge></Card>
      <Card title="Hoy tenés que tomar"><div className="flex items-center gap-3"><Pill className="text-accent" /><div><p className="font-medium">Aspirina 100 mg · 14:00</p><p className="text-sm text-muted">Con comida</p></div></div></Card>
      <div className="grid grid-cols-2 gap-3">
        <Link href="/paciente/chat" className="flex flex-col items-center gap-2 rounded-card border border-line bg-surface p-5 text-center text-sm font-medium"><MessageCircle className="text-primary" size={28} />Hacer una consulta</Link>
        <Link href="/paciente/citas" className="flex flex-col items-center gap-2 rounded-card border border-line bg-surface p-5 text-center text-sm font-medium"><CalendarClock className="text-primary" size={28} />Sacar un turno</Link>
        <Link href="/paciente/mi-dia" className="flex flex-col items-center gap-2 rounded-card border border-line bg-surface p-5 text-center text-sm font-medium"><Upload className="text-primary" size={28} />Cargar mi día</Link>
        <Link href="/paciente/medicacion" className="flex flex-col items-center gap-2 rounded-card border border-line bg-surface p-5 text-center text-sm font-medium"><Pill className="text-primary" size={28} />Mi medicación</Link>
      </div>
      <Card title="Mis consultas anteriores">
        <ul className="divide-y divide-line text-sm">
          <li className="flex justify-between py-2"><span>Control de presión</span><span className="text-muted">7 dic</span></li>
          <li className="flex justify-between py-2"><span>Duda sobre horario de la medicación</span><span className="text-muted">20 nov</span></li>
        </ul>
      </Card>
    </>
  )
}
