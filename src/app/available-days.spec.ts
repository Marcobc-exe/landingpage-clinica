import { getAvailableDays } from './available-days';

const values = (today: Date, count: number, closed: string[] = []) =>
  getAvailableDays(today, count, closed).map((day) => day.value);

describe('getAvailableDays', () => {
  it('empieza mañana y salta el fin de semana', () => {
    // El 7 de enero de 2027 es jueves.
    expect(values(new Date(2027, 0, 7), 3)).toEqual(['2027-01-08', '2027-01-11', '2027-01-12']);
  });

  it('cambia de año y salta los días cerrados', () => {
    expect(values(new Date(2026, 11, 30), 2, ['01-01'])).toEqual(['2026-12-31', '2027-01-04']);
  });

  it('escribe el día completo en español', () => {
    expect(getAvailableDays(new Date(2027, 0, 3), 1, [])[0].label).toBe('Lunes 4 de enero');
  });
});
