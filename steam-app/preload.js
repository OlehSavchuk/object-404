const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("DESKTOP_BRIDGE", {
  platform: process.platform,
  toggleFullscreen: () => ipcRenderer.send("desktop:toggle-fullscreen"),
  unlockAchievement: (id) => ipcRenderer.send("desktop:unlock-achievement", id)
});
