export function isActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  if (href === "/shop") {
    return /^\/(shop|collections|products)(\/|$)/.test(pathname);
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
