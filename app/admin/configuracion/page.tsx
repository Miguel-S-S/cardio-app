import { Button, Card, Field, PageHeader, inputCls } from '@/components/ui'

export default function Page() {
  return (
    <>
      <PageHeader title="Configuración" subtitle="Datos generales del sistema y del sitio público" actions={<Button>Guardar cambios</Button>} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Datos del sistema">
          <div className="space-y-4">
            <Field label="Nombre del sistema"><input className={inputCls} defaultValue="CardioApp" /></Field>
            <Field label="Email de contacto"><input className={inputCls} defaultValue="contacto@cardioapp.ejemplo" /></Field>
            <Field label="Teléfono"><input className={inputCls} defaultValue="0800-CARDIO" /></Field>
            <Field label="Zona horaria"><select className={inputCls}><option>America/Argentina/Buenos_Aires</option></select></Field>
          </div>
        </Card>
        <Card title="Sitio público">
          <div className="space-y-4">
            <Field label="Texto de «Acerca de»"><textarea rows={6} className={inputCls} defaultValue="Plataforma de atención cardiológica: turnos, consultas a distancia y seguimiento de tu salud." /></Field>
            <Field label="Imagen de portada"><input type="file" className={inputCls} /></Field>
            <Field label="Política de cancelación" hint="Se muestra al pedir una cita."><input className={inputCls} defaultValue="Hasta 24 horas antes, sin costo." /></Field>
          </div>
        </Card>
      </div>
    </>
  )
}
