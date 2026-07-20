import { ipcRenderer, contextBridge } from 'electron'
import type { AppInfo, SystemInfo, MessageBoxOptions, WriteFileParams } from './types'

contextBridge.exposeInMainWorld('electronAPI', {
  getAppInfo: async (): Promise<AppInfo> => {
    return ipcRenderer.invoke('get-app-info')
  },
  getSystemInfo: async (): Promise<SystemInfo> => {
    return ipcRenderer.invoke('get-system-info')
  },
  showDialog: async (options: MessageBoxOptions): Promise<number> => {
    return ipcRenderer.invoke('show-dialog', options)
  },
  openFileDialog: async (): Promise<string[]> => {
    return ipcRenderer.invoke('open-file-dialog')
  },
  saveFileDialog: async (): Promise<string | undefined> => {
    return ipcRenderer.invoke('save-file-dialog')
  },
  readFile: async (filePath: string): Promise<string> => {
    return ipcRenderer.invoke('read-file', filePath)
  },
  writeFile: async (params: WriteFileParams): Promise<boolean> => {
    return ipcRenderer.invoke('write-file', params)
  },
  minimizeWindow: async (): Promise<void> => {
    return ipcRenderer.invoke('minimize-window')
  },
  maximizeWindow: async (): Promise<void> => {
    return ipcRenderer.invoke('maximize-window')
  },
  closeWindow: async (): Promise<void> => {
    return ipcRenderer.invoke('close-window')
  },
})
