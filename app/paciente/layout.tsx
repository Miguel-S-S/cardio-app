import Link from 'next/link'
import { HeartPulse } from 'lucide-react'
import { BottomNav } from '@/components/bottom-nav'
import { ThemeToggle } from '@/components/theme-toggle'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col border-x border-line bg-app sm:my-0">
      <header className="flex items-center justify-between bg-primary px-4 py-3 text-primary-fg">
        <Link href="/" className="flex items-center gap-2 font-semibold"><HeartPulse size={20} /> CardioApp</Link>
        <ThemeToggle />
      </header>
      <main className="flex-1 space-y-4 p-4">{children}</main>
      <BottomNav />
    </div>
  )
}
