import { Camera } from 'lucide-react'
import { Card } from '@/components/ui'

const campos = [['Presión sistólica', 'mmHg'], ['Presión diastólica', 'mmHg'], ['Pulso', 'lpm'], ['Peso', 'kg']]
export default function Page() {
  return (
    <>
      <h1 className="text-xl font-semibold">Mi día</h1>
      <Card title="Mediciones">
        <div className="grid grid-cols-2 gap-3">{campos.map(([n, u]) => (
          <label key={n} className="space-y-1 text-sm"><span className="text-xs text-muted">{n}</span><div className="flex items-center rounded-lg border border-line bg-surface-2 px-3"><input inputMode="decimal" className="w-full bg-transparent py-2.5 outline-none" /><span className="text-xs text-muted">{u}</span></div></label>
        ))}</div>
      </Card>
      <Card title="Rutina">
        <div className="space-y-3 text-sm">
          <label className="flex items-center justify-between">¿Hiciste actividad física?<input type="checkbox" className="h-5 w-5 accent-[var(--primary)]" /></label>
          <label className="flex items-center justify-between">Horas de sueño<input type="number" placeholder="7" className="w-20 rounded-lg border border-line bg-surface-2 px-3 py-2" /></label>
          <label className="block">Síntomas<textarea rows={2} className="mt-1 w-full rounded-lg border border-line bg-surface-2 px-3 py-2" placeholder="Opcional" /></label>
        </div>
      </Card>
      <Card title="Alimentación (opcional)">
        <div className="mb-2 flex flex-wrap gap-2 text-xs">{['Desayuno', 'Almuerzo', 'Colación', 'Cena'].map((c, i) => <span key={c} className={`rounded-full border px-3 py-1 ${i === 1 ? 'border-primary bg-primary-soft text-primary' : 'border-line'}`}>{c}</span>)}</div>
        <textarea rows={3} placeholder="¿Qué comiste?" className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm" />
        <button className="mt-2 flex items-center gap-2 text-sm text-muted"><Camera size={16} /> Agregar foto</button>
      </Card>
      <button className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-primary-fg">Guardar mi día</button>
    </>
  )
}
