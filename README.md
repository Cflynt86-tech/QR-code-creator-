# Stats Tracker App

A private mobile app scaffold for tracking baseball and softball rosters, coaches, and season performance.

## Getting Started

1. Open a terminal in `stats-tracker-app`
2. Install dependencies:
   - `npm install`
3. Start the app:
   - `npm start`

## Project Structure

- `App.tsx` — root application and navigation container
- `src/navigation/AppNavigator.tsx` — bottom tabs + player detail stack
- `src/screens` — dashboard, roster, coaches, seasons, player detail screens
- `src/services/storage.ts` — local SQLite persistence layer
- `src/models/types.ts` — baseball/softball data models

## Next Steps

- Add full stat entry and game log screens
- Add position-specific performance tracking
- Add coach notes and season trend charts
- Add optional export/import for backups
