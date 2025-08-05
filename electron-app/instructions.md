# Electron App Setup Instructions

This guide explains how to set up the Electron environment for your Pay-Azhagi Billing Application. Each step includes the reason for performing it, so you understand the purpose behind the setup.

---

## 1. Create the `electron-app/` Folder

**Why?**
This folder will contain all files related to your desktop application. Keeping it separate ensures a clean project structure and makes it easy to manage Electron-specific code.

---

## 2. Initialize with `npm init -y`

**Navigate to the folder:**
```powershell
cd electron-app
```

**Command:**
```sh
npm init -y
```
**Why?**
This creates a `package.json` file, which is essential for managing dependencies, scripts, and metadata for your Electron app. The `-y` flag uses default values to speed up initialization.
Note: You must be inside the `electron-app` directory to initialize the project and install dependencies. 

---

## 3. Install Electron

**Command:**
```sh
npm install electron --save-dev
```
**Why?**
Electron is the framework that lets you build cross-platform desktop apps using web technologies. Installing it as a dev dependency keeps your production bundle clean and ensures Electron is only used for development and packaging.

---

## 4. Add `index.js` and `preload.js` Files

**Why?**
- `index.js`: This is the main process file. It controls the app lifecycle, creates windows, and manages system events.
- `preload.js`: This file runs in the renderer process before other scripts. It is used to expose secure APIs to your frontend code and helps bridge communication between the main and renderer processes.

---

## 5. Configure `electron-builder` (Optional, for Production)

**Command:**
```sh
npm install electron-builder --save-dev
```
**Why?**
`electron-builder` helps you package and distribute your Electron app for Windows, macOS, and Linux. It automates the build process and generates installers, making it easier to release your app to users.

---

## 6. Next Steps
- Start developing your app by editing `index.js` and adding UI code.
- Use the scripts in `package.json` to run and build your app.
- Refer to Electron documentation for advanced features.

---

> Following these steps ensures your Electron app is set up with best practices and ready for development and packaging.
