import Link from 'next/link'
import { HeartPulse, ShieldCheck, Stethoscope, Smartphone } from 'lucide-react'
import { Badge, Button } from '@/components/ui'
import { medicos } from '@/data/mock'
import { ThemeToggle } from '@/components/theme-toggle'

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b border-line bg-surface px-6 py-4">
        <span className="flex items-center gap-2 text-lg font-semibold"><HeartPulse className="text-accent" /> CardioApp</span>
        <nav className="flex items-center gap-4 text-sm"><a href="#medicos" className="text-muted hover:text-ink">Médicos</a><a href="#acerca" className="text-muted hover:text-ink">Acerca de</a><ThemeToggle /><Button variant="secondary">Iniciar sesión</Button><Button>Registrarme</Button></nav>
      </header>
      <section className="mx-auto max-w-5xl px-6 py-16 text-center">
        <Badge tone="primary">Maqueta navegable · datos de ejemplo</Badge>
        <h1 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight">Tu cardiólogo, sus turnos y tus consultas en un solo lugar</h1>
        <p className="mx-auto mt-3 max-w-xl text-muted">Sacá un turno, consultá a distancia, cargá tus estudios y llevá el registro de tu medicación.</p>
        <div className="mt-8 grid gap-4 text-left sm:grid-cols-3">
          {[[ShieldCheck, 'Administrador', 'Médicos, especialidades, usuarios y apariencia', '/admin'], [Stethoscope, 'Profesional', 'Panel, agenda, consultas, historias y cobros', '/profesional'], [Smartphone, 'Paciente', 'App móvil: chat, turnos, medicación y mi día', '/paciente']].map(([I, t, d, h]) => {
            const Icon = I as typeof ShieldCheck
            return <Link key={h as string} href={h as string} className="rounded-card border border-line bg-surface p-5 transition hover:border-primary"><Icon className="text-primary" /><p className="mt-3 font-semibold">{t as string}</p><p className="mt-1 text-sm text-muted">{d as string}</p></Link>
          })}
        </div>
      </section>
      <section id="medicos" className="mx-auto max-w-5xl px-6 pb-16">
        <h2 className="mb-4 text-xl font-semibold">Médicos</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {medicos.filter((m) => m.activo).map((m) => (
            <div key={m.id} className="rounded-card border border-line bg-surface p-5">
              <p className="font-semibold">{m.nombre}</p><p className="text-sm text-muted">{m.clinica}</p>
              <div className="my-3 flex flex-wrap gap-1">{m.esp.map((e) => <Badge key={e}>{e}</Badge>)}</div>
              <div className="flex gap-2"><Button variant="secondary">Ver agenda</Button><Button>Sacar cita</Button></div>
            </div>
          ))}
        </div>
      </section>
      <section id="acerca" className="border-t border-line bg-surface px-6 py-12 text-center text-sm text-muted">Plataforma de atención cardiológica: turnos, consultas a distancia y seguimiento de tu salud.</section>
    </div>
  )
}
