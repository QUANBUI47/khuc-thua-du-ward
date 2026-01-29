/**
 * Config constants - Cấu hình chung cho ứng dụng
 */

export const APP_CONFIG = {
  // App info
  APP_NAME: "Khúc Thừa Dụ Ward",
  APP_DESCRIPTION: "Website chính thức của phường Khúc Thừa Dụ",
  APP_VERSION: "1.0.0",

  // API
  API_BASE_URL:
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000/api",
  API_TIMEOUT: 30000, // 30 seconds

  // Features flags
  FEATURES: {
    ADMIN_PANEL: false, // Phase 2
    AI_FEATURES: false, // Phase 3
    REALTIME: false, // Phase 3
  },

  // Pagination
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
} as const;
