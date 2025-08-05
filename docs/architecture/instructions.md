# Project Setup & Development Instructions

This file documents the step-by-step process for setting up and developing the Pay-Azhagi Billing Application. Update this file as you make progress or add new features.

---

## 1. Prerequisites

- Node.js (LTS version)
  - nvm install latest
  - nvm use latest  # Switch to latest Node.js
  - node -v         # Verify version
- npm or yarn
- .NET 8 SDK (or latest supported)
- Git
- (Optional) VS Code, Docker

---

## 2. Project Initialization Steps

### 2.1. Initialize Git Repository (DONE)
- Create a new git repository in the root folder.
- Add a .gitignore file (Node, .NET, etc.).

### 2.2. Electron App Setup (DONE)
- Create the `electron-app/` folder.
- Initialize with `npm init -y` inside `electron-app/`.
- Install Electron:
  ```sh
  npm install electron --save-dev
  ```
- Add `main.js` and `preload.js` files.
- Configure `electron-builder` for packaging (optional, for production).

### 2.3. React Frontend Setup
- Create the `frontend/` folder.
- Use Create React App or Vite:
  ```sh
  npx create-react-app frontend --template cra-template-typescript
  # or
  npm create vite@latest frontend -- --template react-ts
  ```
- Organize folders as per the project structure (modules, components, etc.).
- Install UI libraries (e.g., Material-UI, Ant Design) as needed.

### 2.4. .NET Backend Setup
- Create the `backend/` folder.
- Scaffold a new ASP.NET Core Web API project:
  ```sh
  dotnet new sln -n PayAzhagi
  dotnet new webapi -n PayAzhagi.API
  dotnet new classlib -n PayAzhagi.Domain
  dotnet new classlib -n PayAzhagi.Infrastructure
  dotnet new classlib -n PayAzhagi.Application
  dotnet sln add backend/PayAzhagi.API/PayAzhagi.API.csproj
  dotnet sln add backend/PayAzhagi.Domain/PayAzhagi.Domain.csproj
  dotnet sln add backend/PayAzhagi.Infrastructure/PayAzhagi.Infrastructure.csproj
  dotnet sln add backend/PayAzhagi.Application/PayAzhagi.Application.csproj
  ```
- Set up EF Core, Serilog, and other dependencies.
- Organize modules (Billing, Inventory, etc.) as per the structure.

---

## 3. Initial Feature Development

### 3.1. Authentication & Login
- Implement authentication API in backend (JWT or cookie-based).
- Create a Login screen in React (frontend/src/modules/auth/).
- Handle login, logout, and session management.

### 3.2. Dashboard
- Create a Dashboard page (frontend/src/modules/dashboard/).
- Show summary widgets (invoices, inventory, etc.).

### 3.3. Core Modules
- **Invoices**: CRUD operations, list, details, PDF export.
- **Inventory**: Product management, stock levels.
- **Settings**: User profile, preferences.

### 3.4. Navigation
- Implement sidebar/menu for module navigation.
- Route protection (require login for protected pages).

---

## 4. Future Modules (To-Do)
- Sales
- Purchases
- Reporting
- AI Assistant
- More as needed

---

## 5. Testing
- Set up unit and integration tests for both frontend and backend.
- Use Jest/React Testing Library for frontend.
- Use xUnit/NUnit for backend.

---

## 6. Documentation
- Update this file as you add new features or make architectural decisions.
- Document API endpoints in `docs/api/`.
- Keep `docs/architecture/project-structure.md` up to date.

---

## 7. Useful Commands

- Start Electron: `npm start` (from electron-app/)
- Start React: `npm start` (from frontend/)
- Start Backend: `dotnet run --project backend/PayAzhagi.API/`

---

## 8. Tips
- Commit often and write clear commit messages.
- Use feature branches for new modules or major changes.
- Keep code modular and follow the folder structure.

---

> Update this file regularly as you progress!
