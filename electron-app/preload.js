const { contextBridge } = require('electron');

// Expose APIs to renderer (React) safely
contextBridge.exposeInMainWorld('api', {
  // Add secure APIs here for communication between Electron and React
  // Example: getAppVersion: () => require('electron').app.getVersion()
});
