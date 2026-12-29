import { formatRut, isValidRut } from './rut';

describe('RUT', () => {
  it.each(['12.345.678-5', '12345678-5', '123456785', ' 12.345.678-5 ', '1.000.005-K', '1000005k'])(
    'acepta %s',
    (rut) => expect(isValidRut(rut)).toBe(true),
  );

  it.each(['12.345.678-9', '12345678', '', 'hola', '1-9', '12.345.67a-5'])('rechaza "%s"', (rut) =>
    expect(isValidRut(rut)).toBe(false),
  );

  it('le da el formato habitual', () => {
    expect(formatRut('123456785')).toBe('12.345.678-5');
    expect(formatRut('1000005k')).toBe('1.000.005-K');
  });
});
