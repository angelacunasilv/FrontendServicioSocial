import type { Campo, Rol, TipoDocumento } from '../types';

export const roles: { title: string; value: Rol }[] = [
  { title: 'Alumno', value: 'ALU' },
  { title: 'Jefe de Oficina de Servicio Social', value: 'JSS' },
  { title: 'Jefe de Departamento de Vinculación', value: 'JDV' },
  { title: 'Administrador del sistema', value: 'ADM' },
];
export const rolNombre = (rol?: Rol) => roles.find(item => item.value === rol)?.title ?? '';
export const tiposDocumento: { title: string; value: TipoDocumento }[] = [
  { title: 'Solicitud de servicio social', value: 'SOLICITUD' },
  { title: 'Carta de aceptación', value: 'CARTA_ACEPTACION' },
  { title: 'Reporte bimestral', value: 'REPORTE_BIMESTRAL' },
  { title: 'Informe final', value: 'REPORTE_FINAL' },
  { title: 'Carta de terminación', value: 'CARTA_TERMINACION' },
];
export function nombreDocumento(tipo: TipoDocumento, numero?: number | null) {
  const nombre = tiposDocumento.find(item => item.value === tipo)?.title ?? tipo;
  return numero ? nombre + ' ' + numero : nombre;
}
export const estados = [
  { title: 'Pendiente de revisión', value: 'PENDIENTE' },
  { title: 'Aceptado', value: 'ACEPTADO' },
  { title: 'Rechazado', value: 'RECHAZADO' },
];
export const fecha = (value: string) => new Intl.DateTimeFormat('es-MX', {
  dateStyle: 'medium', timeZone: 'America/Mazatlan',
}).format(new Date(value));

export const camposContacto: Campo[] = [
  { key: 'area', label: 'Área o departamento', maxlength: 100, full: true },
  { key: 'nombreTitular', label: 'Nombre de la persona titular', maxlength: 100 },
  { key: 'puestoTitular', label: 'Puesto de la persona titular', maxlength: 100 },
  { key: 'nombreResponsable', label: 'Nombre de la persona responsable', maxlength: 100 },
  { key: 'puestoResponsable', label: 'Puesto de la persona responsable', maxlength: 100 },
  { key: 'actividades', label: 'Actividades a realizar', kind: 'textarea', maxlength: 1000, full: true },
  { key: 'telefono', label: 'Teléfono de contacto', maxlength: 24, autocomplete: 'tel' },
  { key: 'correo', label: 'Correo de contacto', kind: 'email', maxlength: 254, autocomplete: 'email' },
  { key: 'domicilio', label: 'Domicilio', maxlength: 200, full: true, autocomplete: 'street-address' },
];
export const camposInterno: Campo[] = [
  { key: 'nombreProyecto', label: 'Nombre del proyecto', maxlength: 100, full: true },
  ...camposContacto,
  { key: 'objetivo', label: 'Objetivo', kind: 'textarea', maxlength: 500, full: true },
  { key: 'cupo', label: 'Cupo total del programa', kind: 'number', min: 1, max: 100000 },
  { key: 'horario', label: 'Horario requerido', maxlength: 100 },
  { key: 'periodo', label: 'Periodo', optional: true, maxlength: 6, hint: 'Formato AAAA-1 o AAAA-2. Ejemplo 2026-2. Se asigna el periodo actual si se omite.' },
];
export const camposExterno: Campo[] = [
  { key: 'nombreEmpresa', label: 'Nombre de la empresa o dependencia', maxlength: 100, full: true },
  ...camposContacto.map(campo => campo.key === 'correo' ? {
    ...campo, hint: 'Correo de la persona o institución que ofrece el servicio social. Ejemplo: contacto@empresa.com.',
  } : campo),
];
