// Datos de ejemplo para las maquetas. No son datos reales.
export const medicos = [
  { id: 1, nombre: 'Dra. Laura Méndez', esp: ['Cardiología clínica', 'Prevención'], clinica: 'Consultorio Centro, Mendoza', mail: 'lmendez@ejemplo.com', activo: true },
  { id: 2, nombre: 'Dr. Martín Ríos', esp: ['Arritmias', 'Electrofisiología'], clinica: 'Clínica del Sol, Córdoba', mail: 'mrios@ejemplo.com', activo: true },
  { id: 3, nombre: 'Dra. Ana Sosa', esp: ['Ecocardiografía'], clinica: 'Centro Cardiológico Norte, Rosario', mail: 'asosa@ejemplo.com', activo: false },
]
export const especialidades = ['Cardiología clínica', 'Arritmias', 'Electrofisiología', 'Ecocardiografía', 'Prevención', 'Insuficiencia cardíaca']
export const citas = [
  { id: 1, fecha: 'Lun 8 dic · 10:00', medico: 'Dra. Laura Méndez', paciente: 'José Luis Saucedo', estado: 'Confirmada', modalidad: 'Presencial' },
  { id: 2, fecha: 'Lun 8 dic · 11:30', medico: 'Dra. Laura Méndez', paciente: 'María Fernández', estado: 'Solicitada', modalidad: 'Videollamada' },
  { id: 3, fecha: 'Mar 9 dic · 09:00', medico: 'Dr. Martín Ríos', paciente: 'Carlos Peralta', estado: 'Reprogramada', modalidad: 'Presencial' },
  { id: 4, fecha: 'Vie 5 dic · 16:00', medico: 'Dra. Laura Méndez', paciente: 'Ana Quiroga', estado: 'Realizada', modalidad: 'Presencial' },
  { id: 5, fecha: 'Jue 4 dic · 12:00', medico: 'Dr. Martín Ríos', paciente: 'Rubén Díaz', estado: 'Cancelada', modalidad: 'Videollamada' },
]
export const estadoTone = { Confirmada: 'primary', Solicitada: 'warn', Reprogramada: 'warn', Realizada: 'ok', Cancelada: 'danger' } as const
export const pacientes = [
  { id: 1, nombre: 'José Luis Saucedo', dni: '30.898.197', edad: 46, ultima: '7 dic 2026', alerta: true },
  { id: 2, nombre: 'María Fernández', dni: '27.455.120', edad: 58, ultima: '1 dic 2026', alerta: false },
  { id: 3, nombre: 'Carlos Peralta', dni: '22.310.884', edad: 63, ultima: '24 nov 2026', alerta: false },
  { id: 4, nombre: 'Ana Quiroga', dni: '35.002.771', edad: 39, ultima: '5 dic 2026', alerta: false },
]
export const presion = [128, 131, 126, 134, 140, 138, 142, 136, 133, 139, 145, 141]
export const pulso = [72, 75, 71, 80, 84, 79, 76, 74, 78, 82, 88, 81]
export const peso = [84.2, 84.0, 83.8, 83.9, 83.5, 83.1, 83.0, 82.8, 82.9, 82.5, 82.3, 82.1]
export const consultasSemana = [4, 7, 5, 9, 6, 3, 2]
export const dias = ['L', 'M', 'X', 'J', 'V', 'S', 'D']
export const hilos = [
  { id: 1, paciente: 'José Luis Saucedo', asunto: 'Mareos al levantarme', estado: 'Compleja · pago pendiente', tono: 'warn' as const, hora: '09:41', nuevo: 2 },
  { id: 2, paciente: 'María Fernández', asunto: 'Consulta por dosis de enalapril', estado: 'Simple · sin costo', tono: 'ok' as const, hora: 'Ayer', nuevo: 0 },
  { id: 3, paciente: 'Carlos Peralta', asunto: 'Resultado de ergometría', estado: 'Sin clasificar', tono: 'neutral' as const, hora: 'Ayer', nuevo: 1 },
]
export const medicacion = [
  { hora: '08:00', droga: 'Enalapril 10 mg', nota: 'En ayunas', estado: 'tomada' },
  { hora: '14:00', droga: 'Aspirina 100 mg', nota: 'Con comida', estado: 'pendiente' },
  { hora: '21:00', droga: 'Atorvastatina 20 mg', nota: 'Antes de dormir', estado: 'pendiente' },
]
