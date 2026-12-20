/**
 * Generates an unambiguous 6-character alphanumeric group code
 * Excludes easily confused characters (0, O, 1, I, L)
 */
const CODE_CHARSET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

export function generateGroupCode(length = 6): string {
  let result = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * CODE_CHARSET.length);
    result += CODE_CHARSET[randomIndex];
  }
  return result;
}

export function validateGroupCode(code: string): boolean {
  if (!code || code.length !== 6) return false;
  const regex = /^[A-Z0-9]{6}$/i;
  return regex.test(code.trim());
}
