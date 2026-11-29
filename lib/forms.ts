export type FormState = { ok?: boolean; error?: string; message?: string; at?: number } | undefined;

export const ok = (message: string): FormState => ({ ok: true, message, at: Date.now() });
export const fail = (error: string): FormState => ({ ok: false, error, at: Date.now() });

export function str(fd: FormData, key: string, max = 500): string {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/** Empty string → null */
export function opt(fd: FormData, key: string, max = 500): string | null {
  return str(fd, key, max) || null;
}

export function long(fd: FormData, key: string) {
  return opt(fd, key, 20000);
}

export function bool(fd: FormData, key: string) {
  return fd.get(key) === "on" || fd.get(key) === "true";
}

export function num(fd: FormData, key: string): number | null {
  const v = str(fd, key).replace(/[,₹\s]/g, "");
  if (!v) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

export function oneOf<T extends string>(fd: FormData, key: string, allowed: readonly T[], fallback: T): T {
  const v = str(fd, key) as T;
  return allowed.includes(v) ? v : fallback;
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const isPhone = (v: string) => /^[+\d][\d\s-]{9,15}$/.test(v);
export const isPan = (v: string) => /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(v.toUpperCase());
export const isUuid = (v: string) => /^[0-9a-f-]{36}$/i.test(v);
export const isUrl = (v: string) => /^https?:\/\/\S+$/i.test(v) || v.startsWith("/");
