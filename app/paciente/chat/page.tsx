import { Paperclip, Send } from 'lucide-react'
import { Badge } from '@/components/ui'

export default function Page() {
  return (
    <div className="-m-4 flex h-[calc(100vh-112px)] flex-col">
      <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2"><div><p className="text-sm font-semibold">Dra. Laura Méndez</p><p className="text-xs text-muted">Mareos al levantarme</p></div><Badge tone="warn">Pago pendiente</Badge></div>
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-4 py-2 text-sm text-primary-fg">Doctora, me mareo al levantarme desde hace tres días.<span className="block text-right text-[10px] opacity-70">09:38 ✓✓</span></p>
        <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-4 py-2 text-sm text-primary-fg">📎 presiones_semana.pdf<span className="block text-right text-[10px] opacity-70">09:41 ✓✓</span></p>
        <p className="max-w-[80%] rounded-2xl rounded-bl-sm bg-surface px-4 py-2 text-sm">Gracias, José. Lo reviso con tu historia y te respondo.<span className="block text-[10px] text-muted">09:50</span></p>
        <div className="rounded-card border border-line bg-surface p-4 text-center">
          <p className="text-sm">La doctora consideró que tu consulta requiere un análisis más completo.</p>
          <p className="my-2 text-2xl font-semibold">$ 18.000</p>
          <button className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-primary-fg">Pagar con Mercado Pago</button>
          <button className="mt-2 w-full rounded-lg border border-line py-3 text-sm font-medium">Pagar por transferencia y adjuntar comprobante</button>
        </div>
      </div>
      <div className="flex items-center gap-2 border-t border-line bg-surface p-3">
        <button aria-label="Adjuntar" className="p-2 text-muted"><Paperclip size={20} /></button>
        <input placeholder="Escribí tu consulta" className="flex-1 rounded-full border border-line bg-surface-2 px-4 py-2.5 text-sm outline-none" />
        <button aria-label="Enviar" className="rounded-full bg-primary p-2.5 text-primary-fg"><Send size={18} /></button>
      </div>
    </div>
  )
}
