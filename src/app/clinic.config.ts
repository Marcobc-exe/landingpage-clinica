/**
 * Datos de la clínica. Es el ÚNICO archivo que hay que tocar para poner datos reales.
 * El teléfono y la dirección son ficticios a propósito.
 */
export const CLINIC = {
  name: 'Clínica Empresarial de la República',
  phoneLabel: '+56 2 0000 0000',
  phoneLink: 'tel:+56200000000',
  address: 'Avenida Ejemplo 123, Santiago',
  schedule: 'Lunes a viernes, de 9:00 a 18:00',
};

/** Cuántos días laborables se ofrecen en el formulario. */
export const DAYS_TO_SHOW = 6;

/**
 * Feriados de fecha fija en Chile (mes-día). Los que cambian cada año,
 * como Viernes Santo, se añaden aquí cuando corresponda.
 */
export const CLOSED_DATES = [
  '01-01',
  '05-01',
  '05-21',
  '07-16',
  '08-15',
  '09-18',
  '09-19',
  '11-01',
  '12-08',
  '12-25',
];

/** Una opción que la persona puede elegir con un botón. */
export interface Option {
  value: string;
  label: string;
}

/** Cuando el valor guardado y el texto visible son iguales. */
const sameLabel = (text: string): Option => ({ value: text, label: text });

export const REASONS: Option[] = [
  'Control o revisión general',
  'Limpieza dental',
  'Dolor de muelas o dientes',
  'Caries o tapaduras',
  'Encías que sangran o duelen',
  'Diente quebrado o tapadura caída',
  'Sacar una muela',
  'Tratamiento de conducto',
  'Prótesis, placa o implantes',
  'Frenillos (ortodoncia)',
  'Otro motivo o no estoy seguro',
].map(sameLabel);

export const TIMES: Option[] = [
  { value: '09:00', label: '9:00 de la mañana' },
  { value: '10:00', label: '10:00 de la mañana' },
  { value: '11:00', label: '11:00 de la mañana' },
  { value: '15:00', label: '3:00 de la tarde' },
  { value: '16:00', label: '4:00 de la tarde' },
  { value: '17:00', label: '5:00 de la tarde' },
];

export const INSURANCES: Option[] = ['Fonasa', 'Isapre'].map(sameLabel);
