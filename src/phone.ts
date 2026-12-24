/** Numer w jednym formacie: „+48 500 600 700”; zagraniczny jako „+380501234567”. Błędny = undefined. */
export function normalizePhone(input: string): string | undefined {
  if (/[^\d\s+()\-.]/.test(input)) return undefined;
  let s = input.replace(/[^\d+]/g, '');
  s = s.slice(Math.max(0, s.lastIndexOf('+'))); // „+48 +48 500…”: numer wklejony po gotowym prefiksie
  s = s.replace(/^(?:\+48)?00/, '+');
  const pl = s.match(/^(?:\+48|48|0)?(?:48)?(\d{3})(\d{3})(\d{3})$/);
  if (pl) return `+48 ${pl[1]} ${pl[2]} ${pl[3]}`;
  return /^\+(?!48|0)\d{9,15}$/.test(s) ? s : undefined;
}
