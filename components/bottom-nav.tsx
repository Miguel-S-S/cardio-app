'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Calendar, Home, MessageCircle, Pill, Smile } from 'lucide-react'

const items = [
  { href: '/paciente', label: 'Inicio', Icon: Home },
  { href: '/paciente/chat', label: 'Chat', Icon: MessageCircle },
  { href: '/paciente/citas', label: 'Citas', Icon: Calendar },
  { href: '/paciente/medicacion', label: 'Medicación', Icon: Pill },
  { href: '/paciente/mi-dia', label: 'Mi día', Icon: Smile },
]
export function BottomNav() {
  const path = usePathname()
  return (
    <nav className="sticky bottom-0 grid grid-cols-5 border-t border-line bg-surface">
      {items.map(({ href, label, Icon }) => {
        const active = href === '/paciente' ? path === href : path.startsWith(href)
        return <Link key={href} href={href} className={`flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium ${active ? 'text-primary' : 'text-muted'}`}><Icon size={22} />{label}</Link>
      })}
    </nav>
  )
}
