# Project Structure

```
Pay-Azhagi/
│
├── electron-app/                        # Electron main process & packaging
│   ├── main.js
│   ├── preload.js
│   ├── electron-builder.json
│   └── assets/
│
├── frontend/                            # ReactJS frontend
│   ├── public/
│   ├── src/
│   │   ├── modules/                     # Feature modules (UI, logic, API calls)
│   │   │   ├── billing/
│   │   │   ├── reporting/
│   │   │   ├── ai-assistant/
│   │   │   └── ...
│   │   ├── components/                  # Shared UI components
│   │   ├── hooks/                       # Custom React hooks
│   │   ├── contexts/                    # React context providers
│   │   ├── utils/                       # Shared utilities/helpers
│   │   ├── services/                    # API clients, service wrappers
│   │   ├── assets/                      # Images, fonts, etc.
│   │   ├── themes/                      # Theme and style configs
│   │   ├── i18n/                        # Localization
│   │   ├── App.js
│   │   └── index.js
│   ├── tests/                           # Frontend tests (unit/integration)
│   │   └── modules/
│   └── package.json
│
├── backend/                             # ASP.NET Core backend
│   ├── PayAzhagi.API/                   # Main API project
│   │   ├── Modules/                     # Modular feature folders
│   │   │   ├── Billing/
│   │   │   │   ├── Controllers/
│   │   │   │   ├── Models/
│   │   │   │   ├── DTOs/
│   │   │   │   ├── Services/
│   │   │   │   ├── Repositories/
│   │   │   │   ├── Validators/
│   │   │   │   ├── Mappers/
│   │   │   │   └── BillingModule.cs
│   │   │   ├── Reporting/
│   │   │   │   ├── Controllers/
│   │   │   │   ├── Models/
│   │   │   │   ├── DTOs/
│   │   │   │   ├── Services/
│   │   │   │   ├── Repositories/
│   │   │   │   ├── Validators/
│   │   │   │   ├── Mappers/
│   │   │   │   └── ReportingModule.cs
│   │   │   ├── AIAssistant/
│   │   │   │   ├── Controllers/
│   │   │   │   ├── Models/
│   │   │   │   ├── DTOs/
│   │   │   │   ├── Services/
│   │   │   │   ├── Repositories/
│   │   │   │   ├── Validators/
│   │   │   │   ├── Mappers/
│   │   │   │   └── AIAssistantModule.cs
│   │   │   └── ...
│   │   ├── Common/                      # Shared helpers, constants, exceptions
│   │   ├── Middleware/                  # Custom middleware (auth, error handling)
│   │   ├── Infrastructure/              # Logging, DI, config, caching, etc.
│   │   ├── Data/                        # DbContext, migrations, seeders
│   │   ├── Utilities/                   # PDF (QuestPDF), Excel (EPPlus), etc.
│   │   ├── appsettings.json
│   │   ├── Program.cs
│   │   └── Startup.cs
│   ├── PayAzhagi.Domain/                # Domain models, interfaces, enums
│   ├── PayAzhagi.Infrastructure/        # EF Core, Serilog, external integrations
│   ├── PayAzhagi.Application/           # Application layer (CQRS, MediatR, etc.)
│   ├── PayAzhagi.Tests/                 # Backend tests (unit/integration)
│   │   ├── Modules/
│   │   │   ├── Billing/
│   │   │   ├── Reporting/
│   │   │   ├── AIAssistant/
│   │   │   └── ...
│   │   ├── Common/
│   │   └── TestUtilities/
│   └── PayAzhagi.sln
│
├── shared/                              # Shared contracts, DTOs, utilities
│   ├── DTOs/
│   ├── Interfaces/
│   └── Constants/
│
├── scripts/                             # Build, start, deploy, migration scripts
│   └── ...
│
├── docs/                                # Documentation, diagrams, API specs
│   ├── architecture/
│   │   └── project-structure.md
│   ├── api/
│   └── ...
│
├── .github/                             # GitHub workflows, issue templates
│   └── workflows/
│
├── .env                                 # Environment variables (sample)
├── .gitignore
└── README.md
```

> This structure is modular, scalable, and ready for future features and modules. Each module contains its own controllers, models, DTOs, services, repositories, validators, and mappers. Shared code, scripts, documentation, and tests are organized for maintainability and growth.
