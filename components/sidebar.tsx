'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Activity, BookOpen, Calendar, CreditCard, Home, MessageSquare, Palette, Settings, Stethoscope, Users, UserCog, ClipboardList, FileText } from 'lucide-react'

const icons = { home: Home, calendar: Calendar, doctors: Stethoscope, specialties: BookOpen, users: Users, palette: Palette, settings: Settings, chat: MessageSquare, patients: UserCog, forms: ClipboardList, pay: CreditCard, pulse: Activity, file: FileText }
export type IconName = keyof typeof icons
export type NavItem = { href: string; label: string; icon: IconName }

export function Sidebar({ items, base }: { items: NavItem[]; base: string }) {
  const path = usePathname()
  return (
    <nav className="no-print flex flex-col gap-1 p-3">
      {items.map(({ href, label, icon }) => {
        const Icon = icons[icon]
        const active = href === base ? path === base : path.startsWith(href)
        return (
          <Link key={href} href={href} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${active ? 'bg-primary-soft text-primary' : 'text-muted hover:bg-surface-2 hover:text-ink'}`}>
            <Icon size={17} /> {label}
          </Link>
        )
      })}
    </nav>
  )
}
