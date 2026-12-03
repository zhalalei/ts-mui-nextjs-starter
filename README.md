# Home Ops Dashboard

A simple local dashboard for household tasks, rooms, projects, device health, and notes.

There is no authentication and no database yet. The dashboard saves data in the browser with `localStorage`, which keeps the first version easy to understand and easy to change.

## File structure

```txt
src/
  components/
    HomeOpsDashboard.tsx      Main dashboard UI, starter data, progress math, localStorage save/load
  pages/
    [[...slug]].tsx           Existing Next.js page route; shows HomeOpsDashboard on the home page
```

Other folders are still part of the original Next.js starter:

```txt
content/                      Markdown and JSON content for starter pages
public/                       Static images and icons
src/components/sections/      Existing starter sections used by non-dashboard pages
src/utils/                    Theme and content helper code
```

## Run locally

Install dependencies:

```txt
npm install
```

Start the app:

```txt
npm run dev
```

Open the local URL printed in your terminal, usually:

```txt
http://localhost:3000
```

## How local saving works

The dashboard uses this browser storage key:

```txt
home-ops-dashboard-data
```

When you check or uncheck tasks, the updated dashboard data is saved in your browser. If you open the app in a different browser or on a different computer, it starts with the sample data again.

## Easy places to expand later

- Add new starter tasks in `starterData.tasks`
- Add rooms or zones in `starterData.rooms`
- Add projects in `starterData.projects`
- Add devices in `starterData.devices`
- Add notes or links in `starterData.tutorials`

When the household is ready for shared accounts, the next step would be replacing `localStorage` with a small backend or database. For now, the app stays intentionally local and beginner-friendly.
