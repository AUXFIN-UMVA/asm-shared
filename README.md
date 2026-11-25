# asm-shared

Shared UI components, map, and production modules used by `asm-dashboard`, `asm-officer` and `asm-portal`.

## How it is used

- This repo is a git submodule in each app, checked out at `shared/`. Apps never edit it in place.
- Source lives in `src/`. It has no `package.json` and no dependencies of its own.
- Each app imports it as `@asm-shared` (plus `@asm-shared/map` and `@asm-shared/production`). Each app's setup:
  - `vite.config.ts`: `resolve.alias` for `@asm-shared` pointing at `./shared/src`, and `resolve.dedupe` for `react`, `react-dom`, `react-router-dom`, and any of `leaflet`, `react-leaflet`, `lucide-react` the app needs. Dedupe makes shared files use the app's single copy of each library.
  - `tsconfig.json`: `paths` for `@asm-shared` pointing at `./shared/src`, and for `react`, `react-router-dom`, and the other libraries, pointing at the app's `node_modules`.
  - `tailwind.config.ts`: `content` includes `./shared/src/**/*.{ts,tsx}` so Tailwind generates classes used by shared components.

### Making changes

1. Edit and test in this repo. Commit and push to `main`.
2. In each app that needs the change: `git submodule update --remote shared`, then commit the updated `shared` pointer.
3. Run the app's tests and build. Shared changes affect all three apps, so update all three.

## Contents

| Export | Kind | Notes |
| --- | --- | --- |
| `SplashScreen` | component | Takes `visible`, `appName`, `iconSrc`. |
| `SyncIndicator` | component | Presentational. Takes `status` and `pendingCount`; apps pass their own sync store values. |
| `BottomNav` | component | Takes `items` (`to`, `label`, `icon`) and optional `className` / `style` for app-specific layout. |
| `Card` | component | Superset of the officer and portal Card APIs (`header`, `footer`, `className`, `style`, `onClick`). |
| `createButton` | factory | Builds a forwardRef Button from per-app `variants` / `sizes` class maps. Handles loading, icons and class composition. |
| `SpinnerIcon` | component | Animated loading ring. Size and colour come from `className`. |
| `Modal` | component | Portal dialog with focus, ESC and backdrop handling. Apps pass `closeIcon` and class slots (`overlayClassName`, `panelClassName`, `headerClassName`, `titleClassName`, `closeButtonClassName`, `bodyClassName`). |
| `subscribeToOnlineStatus` | function | Calls back with the browser's online state and wires `online`/`offline` events. Returns cleanup. |

### Map (`@asm-shared/map`)

Kept on its own entry point so apps without maps don't bundle Leaflet. Requires `leaflet` and `react-leaflet` in the app (both dashboard and officer have them, and both configs dedupe them).

| Export | Notes |
| --- | --- |
| `MineSiteMap` | Takes `mines` (for legend counts), `visibleMines` (pins), a `palette`, `mineralFilter`, `interactionsEnabled`, and `fitToMines`. |
| `MapLegend`, `PinMarker` | Used by `MineSiteMap`. Mines without coordinates are not drawn. |
| `MapPlaceholder` | Loading state. Apps pass translated labels. |
| `useFocusTrap` | Focus trap for fullscreen dialogs. |
| `MapMine`, `MapPalette` | Each app adapts its mine type to `MapMine` and supplies its own colours. |

### Production (`@asm-shared/production`)

Monthly and annual production sections, the stage and annual detail modals, and their types. Moved from `asm-portal`. Requires `lucide-react` (dedupe it in the app's Vite config and map it in tsconfig) and the Tailwind `asm-*` colour tokens (`asm-tint`, `asm-muted`, `asm-line`, `asm-green`, `asm-ink`, `asm-canvas`), which currently exist only in `asm-portal/tailwind.config.ts`.

Each app keeps its own variant colours in `components/ui/Button/Button.tsx` and its own modal colours in `components/ui/Modal/Modal.tsx`. Those are the only places that differ.

## Rules for adding code here

- Shared code must not import from `asm-officer` or `asm-portal`.
- Keep components presentational. Stores stay in each app, because their shapes differ.
- Visual tokens (colours, fonts) come from each app's Tailwind config. Do not hard-code brand colours in shared components.

## Not yet shared

- `Toggle`: officer uses a `<button role="switch">`, portal uses a hidden checkbox inside a `<label>`. Unifying changes the DOM that consumers and tests rely on.
- `Input`, `Header`: APIs and layouts differ between apps.
- `syncStore`, `uiStore`, `authStore`: shapes differ between apps.
