/**
 * Preload: safe bridge. Only openFolder (read-only). No getImageUrl - main returns fileUrl per image.
 */

import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
  openFolder: (): Promise<{
    canceled: boolean;
    folderPath?: string;
    images: Array<{ path: string; name: string; size?: number; fileUrl: string }>;
  }> => ipcRenderer.invoke('open-folder'),
  /** When app was opened via "Open with" an image file */
  getInitialOpenFolder: (): Promise<{
    images: Array<{ path: string; name: string; size?: number; fileUrl: string }>;
    initialIndex: number;
  } | null> => ipcRenderer.invoke('get-initial-open-folder'),
});
