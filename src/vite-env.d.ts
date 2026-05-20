/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TELEGRAM_BOT_USERNAME: string;
  readonly VITE_TELEGRAM_APP_NAME: string;
  readonly VITE_TELEGRAM_DEBUG: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
