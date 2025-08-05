const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 1024,
        height: 768,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
        },
    });

    // Load React app in development - use port 5173 when you created the app with Vite
    win.loadURL('http://localhost:5173');
    // If you use create-react-app, you can use the port 3000:
    // win.loadURL('http://localhost:3000');

    // For production, use:
    // win.loadFile(path.join(__dirname, '../frontend/build/index.html'));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
