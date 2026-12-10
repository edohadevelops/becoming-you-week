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

## Together database sync
The app uses the same Supabase table as Together (`together_data`) but only reads and writes one row, `week_plan_2026_12_14`. Nothing else in Together is touched.
- **Check off blocks:** tap a block in the Simple table. The checkmarks save to the database and reload on any device.
- **Save to Together:** pushes the schedule from `src/schedule.js` into the database. Tap it once the first time.
- **Setup:** copy `.env.example` to `.env.local` and fill in the same Supabase URL and anon key Together uses. For the GitHub Pages site, add them as repository secrets named `VITE_SUPABASE_URL` and `VITE_SUPABASE_KEY` (Settings > Secrets and variables > Actions).
- Without keys the app still works, just local only.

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
