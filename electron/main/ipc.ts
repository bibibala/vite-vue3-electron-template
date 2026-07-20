import {ipcMain, BrowserWindow, dialog, app} from 'electron'
import os from 'node:os'
import fs from 'node:fs/promises'

interface IpcDeps {
    win: BrowserWindow | null
    preload: string
    indexHtml: string
    viteDevServerUrl: string | undefined
}

export function registerIpcHandlers(deps: IpcDeps) {
    const {win, preload, indexHtml, viteDevServerUrl} = deps

    ipcMain.handle('open-win', (_, arg) => {
        const childWindow = new BrowserWindow({
            webPreferences: {
                preload,
                nodeIntegration: true,
                contextIsolation: false,
            },
        })

        if (viteDevServerUrl) {
            childWindow.loadURL(`${viteDevServerUrl}#${arg}`)
        } else {
            childWindow.loadFile(indexHtml, {hash: arg})
        }
    })

    ipcMain.handle('get-app-info', () => {
        return {
            name: app.getName(),
            version: app.getVersion(),
            path: app.getPath('userData'),
            platform: process.platform,
        }
    })

    ipcMain.handle('get-system-info', () => {
        return {
            hostname: os.hostname(),
            platform: os.platform(),
            arch: os.arch(),
            cpu: os.cpus().length,
            memory: Math.round(os.totalmem() / (1024 * 1024 * 1024)),
        }
    })

    ipcMain.handle('show-dialog', async (_, options) => {
        const result = await dialog.showMessageBox(win!, options)
        return result.response
    })

    ipcMain.handle('open-file-dialog', async () => {
        const result = await dialog.showOpenDialog(win!, {
            properties: ['openFile'],
        })
        return result.filePaths
    })

    ipcMain.handle('save-file-dialog', async () => {
        const result = await dialog.showSaveDialog(win!, {})
        return result.filePath
    })

    ipcMain.handle('read-file', async (_, filePath) => {
        return await fs.readFile(filePath, 'utf-8')

    })

    ipcMain.handle('write-file', async (_, {filePath, content}) => {
        await fs.writeFile(filePath, content, 'utf-8')
        return true
    })

    ipcMain.handle('minimize-window', () => {
        win?.minimize()
    })

    ipcMain.handle('maximize-window', () => {
        if (win?.isMaximized()) {
            win.restore()
        } else {
            win?.maximize()
        }
    })

    ipcMain.handle('close-window', () => {
        win?.close()
    })
}
