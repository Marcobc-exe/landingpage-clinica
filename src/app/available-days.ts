import { Option } from './clinic.config';

const dayFormatter = new Intl.DateTimeFormat('es-CL', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

/** Convierte una fecha en texto: "Lunes 4 de enero". */
function formatDay(date: Date): string {
  const text = dayFormatter.format(date).replace(',', '');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Devuelve los próximos días laborables, empezando por mañana.
 * Salta sábados, domingos y las fechas cerradas (formato "mes-día").
 */
export function getAvailableDays(today: Date, count: number, closedDates: string[]): Option[] {
  const days: Option[] = [];
  const date = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  while (days.length < count) {
    date.setDate(date.getDate() + 1);

    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;

    if (!isWeekend && !closedDates.includes(`${month}-${day}`)) {
      days.push({ value: `${date.getFullYear()}-${month}-${day}`, label: formatDay(date) });
    }
  }

  return days;
}
