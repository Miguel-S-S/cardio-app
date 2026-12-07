'use client'

import { Moon, Sun } from 'lucide-react'
import { useAppearance } from '@/lib/appearance'

export function ThemeToggle() {
  const [cfg, set] = useAppearance()
  const dark = cfg.theme === 'dark'
  return (
    <button onClick={() => set({ ...cfg, theme: dark ? 'light' : 'dark' })} aria-label="Cambiar tema" className="rounded-lg border border-line p-2 text-muted hover:bg-surface-2">
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  )
}
