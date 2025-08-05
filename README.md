# Pay-Azhagi Desktop App - Local Development Setup (Windows)

## Prerequisites

Before you start, make sure the following software is installed on your Windows machine:

- **Node.js (LTS version)**
- **npm** (comes with Node.js)
- **Git**
- **.NET 8 SDK** (if working on backend)
- (Optional) **VS Code**

---

## Getting Started

1. **Clone the repository:**
   ```powershell
   git clone git@github.com:Arun-Prasath-Balaiyan/Pay-Azhagi.git
   cd Pay-Azhagi
   ```

2. **Navigate to the Electron app folder:**
   ```powershell
   cd electron-app
   ```

3. **Install dependencies:**
   ```powershell
   npm install
   ```

4. **Start the Electron app (after setting up your React frontend):**
   ```powershell
   npx electron .
   ```
   > By default, Electron loads the React app from http://localhost:3000. Make sure your React development server is running.

---

## Notes
- For backend/API development, refer to the backend setup instructions in `docs/architecture/instructions.md`.
- Update this README with additional steps as your project evolves.

---

> For troubleshooting or more details, see the documentation in `docs/architecture/instructions.md`.
