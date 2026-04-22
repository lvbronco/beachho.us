import type { RouteLocationNormalized } from "vue-router";

export function canAccessAdmin(to: RouteLocationNormalized): boolean {
  if (import.meta.env.DEV) {
    return true;
  }

  const keyFromQuery = typeof to.query.key === "string" ? to.query.key : "";
  const expected = import.meta.env.VITE_ADMIN_ACCESS_KEY;
  if (!expected) {
    return false;
  }

  return keyFromQuery.length > 0 && keyFromQuery === expected;
}
