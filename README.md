# Hamm

Hamm is an offline-first desktop app for small teams to record income and expenses, manage category budgets, and review monthly reports. The interface is based on the existing Hamm interactive prototype and is packaged for Windows with Electron.

- Indonesian and English interface
- Income and expense transactions with optional receipt images
- Category budgets, search, and monthly CSV reports
- Light and dark themes
- Data stays on this computer; the app has no account or server

## Run on Windows

1. Install Node.js 22.12 or newer from [nodejs.org](https://nodejs.org/).
2. Open PowerShell in this folder.
3. Install dependencies and start Hamm:

   ```powershell
   npm install
   npm run dev
   ```

## Build the Windows installer

In PowerShell, from this folder, run:

```powershell
npm install
npm run build:win
```

The installer will be created in `release/` as `Hamm-Setup-0.1.0-x64.exe`. Run it on Windows to install Hamm. The installer is unsigned, so Windows SmartScreen may show its standard warning.

## Data and backups

Hamm stores its records in the app's local browser storage on this computer. Reinstalling normally preserves the app's user data, but uninstalling with the option to remove app data or deleting the Windows profile can erase it. Export CSV reports regularly and keep copies of important receipt images.

The old Usaha Kita download site and its existing installers are preserved in [`website-usahakita/`](website-usahakita/); they are not included in Hamm's installer.
