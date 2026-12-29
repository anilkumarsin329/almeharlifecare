export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

/** Accepts Indian mobile numbers with or without +91, spaces and dashes. */
export function isIndianMobile(value: string): boolean {
  return /^(\+?91|0)?[6-9]\d{9}$/.test(value.replace(/[\s-]/g, ""));
}
