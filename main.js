const { app, BrowserWindow } = require("electron");

// Only allow ONE copy of the app to run at a time
const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  // Another copy is already running, so quit this one
  app.quit();
} else {
  let win;

  function createWindow() {
    win = new BrowserWindow({
      title: "My Little Calendar",
      width: 230,
      height: 250,

      resizable: false,
      maximizable: false,
      fullscreenable: false,

      frame: false,
      transparent: true,
      backgroundColor: "#00000000",

      alwaysOnTop: false,
      skipTaskbar: true,

      webPreferences: {
        contextIsolation: true
      }
    });

    win.loadFile("index.html");
  }

  // If a second copy is started, just show the existing widget
  app.on("second-instance", () => {
    if (win) {
      if (win.isMinimized()) win.restore();
      win.show();
    }
  });

  app.whenReady().then(() => {
    createWindow();

    // Register auto-start only for the installed app, never for "npm start"
    if (process.platform === "win32" && app.isPackaged) {
      app.setLoginItemSettings({
        openAtLogin: true
      });
    }
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });
}