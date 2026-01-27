/**
 * Route constants - Định nghĩa tất cả các routes trong ứng dụng
 */

export const ROUTES = {
  // Public routes
  HOME: "/",
  ABOUT: "/gioi-thieu",
  DI_TICH_LICH_SU: "/di-tich-lich-su",
  DU_AN_CONG_TRINH: "/du-an",
  TIN_TUC: "/tin-tuc",
  BAN_DO: "/ban-do",
  LOGIN: "/dang-nhap",

  // Admin routes (Phase 2)
  ADMIN: "/admin",
  ADMIN_DASHBOARD: "/admin/dashboard",
  ADMIN_USERS: "/admin/users",
  ADMIN_CONTENT: "/admin/content",
  ADMIN_SETTINGS: "/admin/settings",

  // API routes (Phase 2+)
  API: "/api",
} as const;

export type RouteKey = keyof typeof ROUTES;
export type RouteValue = (typeof ROUTES)[RouteKey];
