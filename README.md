# Becoming You Week (Dec 14 to 20, 2026)

A React (Vite) app for Gloria and Amen's week: prayer, planning, outings, deliveries.

## Views
- **Simple table:** Mon to Fri rows, 2-hour columns, big color-coded blocks with icons (the at-a-glance view).
- **Horizontal timetable:** one row per day, time runs left to right.
- **Calendar view:** classic week grid.

Tap a block (timetable/calendar) for details. Legend chips hide/show categories. Print uses larger text and wider letter spacing.

## Run it
```
npm install
npm run dev      # local preview
npm run build    # production build in dist/
```

## Edit the schedule
All times, titles, notes and the simple table cells are in `src/schedule.js`.
Placeholders to confirm: Highway Patrol time, Sat/Sun delivery hours, Sunday church time, restaurant lunch hours, Dec 18 Showboat lunch sailing.

## Put it on GitHub
1. Create an empty repo on github.com (for example `becoming-you-week`).
2. In this folder:
   ```
   git remote add origin https://github.com/YOUR-USERNAME/becoming-you-week.git
   git branch -M main
   git push -u origin main
   ```
3. Optional live link: in the repo go to Settings > Pages and set Source to "GitHub Actions". The included workflow (`.github/workflows/deploy.yml`) builds and publishes on every push.
