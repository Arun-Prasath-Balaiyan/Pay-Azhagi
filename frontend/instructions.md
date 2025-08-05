# ReactJS UI Setup Instructions (JavaScript)

This guide explains how to set up and start designing your ReactJS UI for the Pay-Azhagi desktop app (using Electron).

---

## 1. Create the React App (JavaScript)

In your project root, run:
```powershell
npm create vite@latest frontend -- --template react
```
	OR
```powershell
npx create-react-app frontend
```
Note: Replace `frontend` with your desired app name.
---

## 2. Navigate to the React App Folder

```powershell
cd frontend
```

---

## 3. Install Dependencies

```powershell
npm install
```
*(Optional: Install UI libraries like Material-UI if you want)*

---

## 4. Start the React Development Server

```powershell
npm run dev

npm start 	# if you use create-react-app
```
This will run your app at `http://localhost:3000` (or another port if you change it).

---

## 5. Design Your UI
- Edit files in `src/` (e.g., `App.js`, `components/`).
- Build your pages, components, and features using normal ReactJS.

---

## 6. Integrate with Electron
- Make sure your Electron `index.js` loads the React dev server URL (`http://localhost:3000`).
- For production, build React (`npm run build`) and update Electron to load the static files.

---

## 7. Test in Electron
- With React dev server running, start Electron:
  ```powershell
  cd ../electron-app
  npx electron .
  ```
- Your desktop app should display your React UI.

---

> Update this file as you add new features or change your setup!
