/** Turns a typed phone number into international form, or "" if it can't be one. Numbers that start with 0 are read as Nigerian. */
export function toPhone(raw: string): string {
  let s = raw.replace(/[\s().-]/g, "");
  if (s.startsWith("00")) s = `+${s.slice(2)}`;
  if (/^0[789]\d{9}$/.test(s)) s = `+234${s.slice(1)}`;
  else if (/^[789]\d{9}$/.test(s)) s = `+234${s}`;
  else if (/^234[789]\d{9}$/.test(s)) s = `+${s}`;
  s = s.replace(/^\+2340/, "+234");
  if (s.startsWith("+234")) return /^\+234[789]\d{9}$/.test(s) ? s : "";
  return /^\+[1-9]\d{7,14}$/.test(s) ? s : "";
}
