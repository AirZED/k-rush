# K-Rush

Stake. Pick your target. Cash out before it drops.

A single-player multiplier game: a chart climbs from 1.00x and can drop at any moment. You stake, choose your cash-out target (e.g. 2x, 2.5x, 5x), and win that multiple of your stake if the chart reaches it before it drops—otherwise you lose your stake.

## Running npm from Cursor

If `npm` isn’t found in Cursor’s terminal (e.g. when using nvm), use either of these:

1. **Integrated terminal (login shell)**  
   The project configures the integrated terminal to start as a login shell so `nvm` is loaded. Open a **new** terminal in Cursor and run:
   ```bash
   npm install
   npm start
   ```

2. **Wrapper script (always works)**  
   From the project root:
   ```bash
   bash scripts/ensure-node.sh npm install
   bash scripts/ensure-node.sh npm run start
   ```

3. **VS Code tasks**  
   Run **Terminal → Run Task** and choose:
   - **npm install (with nvm)** to install dependencies
   - **Expo start (with nvm)** to start the dev server

## Scripts

- `npm start` — Start Expo (press `w` for web, `a` for Android, `i` for iOS)
- `npm run android` — Expo with Android
- `npm run ios` — Expo with iOS
- `npm run web` — Expo for web

## Tech

- Expo, React Native, TypeScript
- NativeWind (Tailwind-style styling)
- React Native Animated for the chart
