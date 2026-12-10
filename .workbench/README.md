# Private Workbench (`.workbench`)

Hidden personal productivity & SaaS tool workspace (Windows `Hidden` attribute enabled; blocked from HTTP access on `:3456` via `server.js`).

## Dynamic Workbench Console
- Double-click **`open-workbench.bat`** to start the private local Workbench Console (`http://127.0.0.1:3777`) and open `index.html`.
- `index.html` automatically discovers current & future tools placed in `ops/`, `html-tools/{mini,standard,suite}/`, and `react-tools/{mini,standard,suite}/`, lets you run/launch/inspect/enable/delete each tool, manage subscription tiers, and scaffold new tools.

## Folder Categorization
- `ops/` — Internal server launchers (`start-servers.bat`, `rebuild-and-start.bat`, `stop-servers.bat`, `manage-servers.ps1`, `workbench-server.js`, `logs/`)
- `html-tools/{mini,standard,suite}/` — Pure HTML/CSS/JS zero-build tools grouped by size
- `react-tools/{mini,standard,suite}/` — React / Next.js tools grouped by size
- `billing/plans.config.json` — Subscription plan definitions & entitlement rules
- `tools.registry.json` — Master catalog mapping each tool's stack, size, entry path, and subscription tier
