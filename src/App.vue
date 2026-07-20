<script setup lang="ts">
import { onMounted } from 'vue'
import {
  appInfo, systemInfo, mainMessage,
  loadAppInfo, loadSystemInfo, listenMainMessage,
  showInfoDialog, showConfirmDialog,
  openFile, readFileContent, writeFileContent,
  minimizeWindow, maximizeWindow, closeWindow,
} from '@/actions/ipc'

const filePath = defineModel<string>('filePath', { default: '' })
const fileContent = defineModel<string>('fileContent', { default: '' })

async function handleOpenFile() {
  const paths = await openFile()
  if (paths.length > 0) {
    filePath.value = paths[0]
    fileContent.value = await readFileContent(paths[0])
  }
}

async function handleSaveFile() {
  if (!filePath.value) return
  await writeFileContent(filePath.value, fileContent.value)
  await showInfoDialog('保存成功', `文件已保存到 ${filePath.value}`)
}

onMounted(() => {
  listenMainMessage()
  loadAppInfo()
  loadSystemInfo()
})
</script>

<template>
  <div class="container">
    <h1>Electron IPC Demo</h1>

    <section v-if="mainMessage" class="card">
      <h3>主进程消息</h3>
      <p>{{ mainMessage }}</p>
    </section>

    <section v-if="appInfo" class="card">
      <h3>应用信息</h3>
      <ul>
        <li>名称：{{ appInfo.name }}</li>
        <li>版本：{{ appInfo.version }}</li>
        <li>数据目录：{{ appInfo.path }}</li>
        <li>平台：{{ appInfo.platform }}</li>
      </ul>
    </section>

    <section v-if="systemInfo" class="card">
      <h3>系统信息</h3>
      <ul>
        <li>主机名：{{ systemInfo.hostname }}</li>
        <li>平台：{{ systemInfo.platform }}</li>
        <li>架构：{{ systemInfo.arch }}</li>
        <li>CPU 核心数：{{ systemInfo.cpu }}</li>
        <li>内存：{{ systemInfo.memory }} GB</li>
      </ul>
    </section>

    <section class="card">
      <h3>对话框</h3>
      <div class="btn-group">
        <button @click="showInfoDialog('这是一条信息', '详细信息')">信息对话框</button>
        <button @click="showConfirmDialog('确认执行此操作？')">确认对话框</button>
      </div>
    </section>

    <section class="card">
      <h3>文件操作</h3>
      <div class="btn-group">
        <button @click="handleOpenFile">打开文件</button>
        <button :disabled="!filePath" @click="handleSaveFile">保存文件</button>
      </div>
      <p v-if="filePath" class="file-path">当前文件：{{ filePath }}</p>
      <textarea v-if="filePath" v-model="fileContent" class="file-content" />
    </section>

    <section class="card">
      <h3>窗口控制</h3>
      <div class="btn-group">
        <button @click="minimizeWindow">最小化</button>
        <button @click="maximizeWindow">最大化</button>
        <button @click="closeWindow">关闭</button>
      </div>
    </section>
  </div>
</template>

<style>
:root {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
  line-height: 1.5;
  font-weight: 400;
  color-scheme: light dark;
  color: rgba(255, 255, 255, 0.87);
  background-color: #242424;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

#app {
  max-width: 640px;
  margin: 0 auto;
  padding: 2rem;
}
</style>

<style scoped>
.container h1 {
  text-align: center;
  font-size: 1.6em;
}

.card {
  padding: 1em;
  margin-bottom: 1em;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
}

.card h3 {
  margin: 0 0 0.5em;
  font-size: 1em;
}

.card ul {
  margin: 0;
  padding-left: 1.2em;
}

.btn-group {
  display: flex;
  gap: 0.5em;
  flex-wrap: wrap;
}

button {
  border-radius: 6px;
  border: 1px solid transparent;
  padding: 0.4em 0.8em;
  font-size: 0.9em;
  font-weight: 500;
  font-family: inherit;
  background-color: #1a1a1a;
  color: rgba(255, 255, 255, 0.87);
  cursor: pointer;
  transition: border-color 0.25s;
}

button:hover:not(:disabled) {
  border-color: #646cff;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.file-path {
  margin: 0.5em 0 0;
  font-size: 0.85em;
  color: #888;
}

.file-content {
  width: 100%;
  min-height: 120px;
  margin-top: 0.5em;
  padding: 0.5em;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #1a1a1a;
  color: rgba(255, 255, 255, 0.87);
  font-family: monospace;
  font-size: 0.85em;
  resize: vertical;
}
</style>
