import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CardioApp',
  description: 'Gestión de historias clínicas, citas y consultas cardiológicas',
}

// Aplica el tema guardado antes de pintar para evitar el parpadeo.
const themeScript = `try{var s=JSON.parse(localStorage.getItem('cardio-appearance')||'{}');var d=document.documentElement;
var t=s.theme||'light';if(t==='system')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
d.dataset.theme=t;if(s.primary)d.style.setProperty('--primary',s.primary);if(s.density)d.dataset.density=s.density;}catch(e){}`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={geistSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
