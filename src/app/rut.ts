/** Quita puntos, guiones y espacios: "12.345.678-5" pasa a "123456785". */
function cleanRut(rut: string): string {
  return rut.replace(/[.\-\s]/g, '').toUpperCase();
}

/** Calcula el dígito verificador con el algoritmo "módulo 11". */
function checkDigit(body: string): string {
  let sum = 0;
  let factor = 2;

  // Se recorre de derecha a izquierda multiplicando por 2, 3, 4, 5, 6, 7 y vuelta a 2.
  for (const digit of [...body].reverse()) {
    sum += Number(digit) * factor;
    factor = factor === 7 ? 2 : factor + 1;
  }

  const result = 11 - (sum % 11);
  if (result === 11) return '0';
  if (result === 10) return 'K';
  return String(result);
}

/** Comprueba que el RUT esté bien escrito, según su dígito verificador. Acepta puntos, guion y K minúscula. */
export function isValidRut(rut: string): boolean {
  const clean = cleanRut(rut);
  return /^\d{7,8}[\dK]$/.test(clean) && checkDigit(clean.slice(0, -1)) === clean.slice(-1);
}

/** Escribe el RUT de la forma habitual: "12.345.678-5". */
export function formatRut(rut: string): string {
  const clean = cleanRut(rut);
  const body = clean.slice(0, -1).replace(/\B(?=(\d{3})+$)/g, '.');
  return `${body}-${clean.slice(-1)}`;
}
