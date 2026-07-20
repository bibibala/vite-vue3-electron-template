import { ref } from 'vue'
import type { AppInfo, SystemInfo } from '../../shared/electron-types'

export const appInfo = ref<AppInfo | null>(null)
export const systemInfo = ref<SystemInfo | null>(null)
export const mainMessage = ref('')

export async function loadAppInfo() {
  appInfo.value = await window.electronAPI.getAppInfo()
}

export async function loadSystemInfo() {
  systemInfo.value = await window.electronAPI.getSystemInfo()
}

export function listenMainMessage() {
  window.ipcRenderer.on('main-process-message', (_event, ...args) => {
    mainMessage.value = args.join(' ')
  })
}

export async function showInfoDialog(message: string, detail?: string) {
  return window.electronAPI.showDialog({
    type: 'info',
    title: '信息',
    message,
    detail,
    buttons: ['确定'],
  })
}

export async function showConfirmDialog(message: string) {
  const result = await window.electronAPI.showDialog({
    type: 'question',
    title: '确认',
    message,
    buttons: ['取消', '确定'],
  })
  return result === 1
}

export async function openFile() {
  return window.electronAPI.openFileDialog()
}

export async function saveFile() {
  return window.electronAPI.saveFileDialog()
}

export async function readFileContent(filePath: string) {
  return window.electronAPI.readFile(filePath)
}

export async function writeFileContent(filePath: string, content: string) {
  return window.electronAPI.writeFile({ filePath, content })
}

export async function minimizeWindow() {
  return window.electronAPI.minimizeWindow()
}

export async function maximizeWindow() {
  return window.electronAPI.maximizeWindow()
}

export async function closeWindow() {
  return window.electronAPI.closeWindow()
}
