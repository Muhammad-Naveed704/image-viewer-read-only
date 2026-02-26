/// <reference types="vite/client" />

/** Exposed by preload (read-only APIs only) */
interface ElectronAPI {
  platform: string;
  openFolder: () => Promise<{
    canceled: boolean;
    folderPath?: string;
    images: Array<{ path: string; name: string; size?: number; fileUrl: string }>;
  }>;
  getInitialOpenFolder: () => Promise<{
    images: Array<{ path: string; name: string; size?: number; fileUrl: string }>;
    initialIndex: number;
  } | null>;
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI;
  }
}

export {};
