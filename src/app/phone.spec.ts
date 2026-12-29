import { formatPhone, isValidPhone } from './phone';

describe('teléfono', () => {
  it.each(['912345678', '9 1234 5678', '+56 9 1234 5678', '56912345678', '2 2345 6789'])(
    'acepta %s',
    (phone) => expect(isValidPhone(phone)).toBe(true),
  );

  it.each(['', '12345678', '91234567', '9123456789', 'mi teléfono'])('rechaza "%s"', (phone) =>
    expect(isValidPhone(phone)).toBe(false),
  );

  it('le da el formato habitual', () => {
    expect(formatPhone('912345678')).toBe('+56 9 1234 5678');
  });
});
