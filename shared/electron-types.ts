export interface AppInfo {
  name: string
  version: string
  path: string
  platform: string
}

export interface SystemInfo {
  hostname: string
  platform: string
  arch: string
  cpu: number
  memory: number
}

export interface MessageBoxOptions {
  type?: 'none' | 'info' | 'error' | 'question' | 'warning'
  title?: string
  message: string
  detail?: string
  buttons?: string[]
}

export interface WriteFileParams {
  filePath: string
  content: string
}

export interface ElectronAPI {
  getAppInfo: () => Promise<AppInfo>
  getSystemInfo: () => Promise<SystemInfo>
  showDialog: (options: MessageBoxOptions) => Promise<number>
  openFileDialog: () => Promise<string[]>
  saveFileDialog: () => Promise<string | undefined>
  readFile: (filePath: string) => Promise<string>
  writeFile: (params: WriteFileParams) => Promise<boolean>
  minimizeWindow: () => Promise<void>
  maximizeWindow: () => Promise<void>
  closeWindow: () => Promise<void>
}
