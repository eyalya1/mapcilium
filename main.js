const { app, BrowserWindow } = require('electron');

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        },
        // Optional: Make it look more native on Linux
        frame: true,  // Set to false for frameless window
        titleBarStyle: 'default'
    });

    // Load the HTML file (same directory as main.js)
    win.loadFile('index.html');
    
    // Optional: Open DevTools for debugging
    // win.webContents.openDevTools();
}

app.whenReady().then(createWindow);

// Quit when all windows are closed
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
