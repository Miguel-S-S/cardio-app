import Link from 'next/link'
import { Bell, HeartPulse, Search } from 'lucide-react'
import { Sidebar, type NavItem } from './sidebar'
import { ThemeToggle } from './theme-toggle'
import { Avatar } from './ui'

const roles = {
  admin: {
    label: 'Administrador', user: 'Admin del sistema', base: '/admin',
    nav: [
      { href: '/admin', label: 'Inicio', icon: 'home' },
      { href: '/admin/citas', label: 'Citas', icon: 'calendar' },
      { href: '/admin/medicos', label: 'Médicos', icon: 'doctors' },
      { href: '/admin/especialidades', label: 'Especialidades', icon: 'specialties' },
      { href: '/admin/usuarios', label: 'Usuarios', icon: 'users' },
      { href: '/admin/apariencia', label: 'Apariencia', icon: 'palette' },
      { href: '/admin/configuracion', label: 'Configuración', icon: 'settings' },
    ] as NavItem[],
  },
  profesional: {
    label: 'Profesional', user: 'Dra. Laura Méndez', base: '/profesional',
    nav: [
      { href: '/profesional', label: 'Inicio', icon: 'home' },
      { href: '/profesional/citas', label: 'Citas y agenda', icon: 'calendar' },
      { href: '/profesional/consultas', label: 'Consultas', icon: 'chat' },
      { href: '/profesional/pacientes', label: 'Pacientes', icon: 'patients' },
      { href: '/profesional/formularios', label: 'Formularios', icon: 'forms' },
      { href: '/profesional/cobros', label: 'Cobros', icon: 'pay' },
    ] as NavItem[],
  },
}

export function Shell({ role, children }: { role: keyof typeof roles; children: React.ReactNode }) {
  const r = roles[role]
  return (
    <div className="flex min-h-screen">
      <aside className="no-print hidden w-60 shrink-0 border-r border-line bg-surface md:block">
        <Link href="/" className="flex items-center gap-2 border-b border-line px-5 py-4">
          <HeartPulse className="text-accent" size={22} />
          <span className="text-lg font-semibold tracking-tight">CardioApp</span>
        </Link>
        <Sidebar items={r.nav} base={r.base} />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print flex items-center gap-3 border-b border-line bg-surface px-5 py-3">
          <div className="relative max-w-sm flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input placeholder="Buscar paciente por apellido o DNI" className="w-full rounded-lg border border-line bg-surface-2 py-2 pl-9 pr-3 text-sm outline-none focus:border-primary" />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <ThemeToggle />
            <button aria-label="Avisos" className="relative rounded-lg border border-line p-2 text-muted hover:bg-surface-2">
              <Bell size={16} /><span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-accent" />
            </button>
            <div className="flex items-center gap-2"><Avatar name={r.user.replace('Dra. ', '')} /><div className="hidden text-sm leading-tight sm:block"><p className="font-medium">{r.user}</p><p className="text-xs text-muted">{r.label}</p></div></div>
          </div>
        </header>
        <main className="flex-1 p-5 md:p-8">{children}</main>
      </div>
    </div>
  )
}
