const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

let steamClient = null;
try {
  const steamworks = require("steamworks.js");
  const appId = parseInt(process.env.STEAM_APP_ID || "480", 10);
  steamClient = steamworks.init(appId);
  steamworks.electronEnableSteamOverlay();
  console.log("[Steamworks] Connected successfully (AppID:", appId, ")");
} catch (err) {
  console.log("[Steamworks] Running in standalone offline mode:", err.message);
}

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 760,
    minWidth: 960,
    minHeight: 600,
    title: "OBJECT-404: Winter of Warm Hearts",
    backgroundColor: "#0e0f18",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  const bundledPath = path.join(__dirname, "app", "index.html");
  const devPath = path.join(__dirname, "..", "sharashka-noir", "index.html");
  const targetHtml = fs.existsSync(bundledPath) ? bundledPath : devPath;
  const query = process.env.STEAM_DEMO === "1" ? { demo: "1" } : {};

  mainWindow.loadFile(targetHtml, { query });
}

ipcMain.on("desktop:toggle-fullscreen", () => {
  if (mainWindow) mainWindow.setFullScreen(!mainWindow.isFullScreen());
});

ipcMain.on("desktop:unlock-achievement", (_ev, achId) => {
  if (steamClient && steamClient.achievement) {
    try {
      steamClient.achievement.activate(achId);
    } catch (e) {
      console.warn("[Steamworks] Achievement error:", e.message);
    }
  }
});

app.whenReady().then(createWindow);
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
