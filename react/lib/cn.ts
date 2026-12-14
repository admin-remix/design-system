export type ClassInput =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassInput[]
  | Record<string, boolean | null | undefined>;

export function cn(...inputs: ClassInput[]): string {
  let out = '';
  for (const input of inputs) {
    if (!input) continue;
    if (typeof input === 'string' || typeof input === 'number') {
      if (out) out += ' ';
      out += String(input);
    } else if (Array.isArray(input)) {
      const nested = cn(...input);
      if (nested) {
        if (out) out += ' ';
        out += nested;
      }
    } else if (typeof input === 'object') {
      for (const [key, value] of Object.entries(input)) {
        if (value) {
          if (out) out += ' ';
          out += key;
        }
      }
    }
  }
  return out;
}
