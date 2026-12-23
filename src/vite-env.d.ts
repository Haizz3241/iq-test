/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_REPORT_API_URL?: string;
  readonly VITE_ENABLE_EMAIL_UI?: string;
  readonly VITE_BASE_PATH?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
