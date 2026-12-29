/** Deja solo los 9 dígitos chilenos, sin el +56. Devuelve null si el número no es válido. */
function nationalDigits(phone: string): string | null {
  const clean = phone.replace(/[\s().\-]/g, '');
  return /^(?:\+?56)?([2-9]\d{8})$/.exec(clean)?.[1] ?? null;
}

/** Indica si es un teléfono chileno de 9 dígitos, con o sin +56. */
export function isValidPhone(phone: string): boolean {
  return nationalDigits(phone) !== null;
}

/** Escribe el teléfono de la forma habitual: "+56 9 1234 5678". */
export function formatPhone(phone: string): string {
  const digits = nationalDigits(phone);
  return digits ? `+56 ${digits[0]} ${digits.slice(1, 5)} ${digits.slice(5)}` : phone;
}
