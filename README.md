# Nachess

Learn chess openings line by line. English and Spanish (opening names included).

## Structure

```
packages/core   Platform-agnostic logic (openings data, line identification, trainer, i18n)
apps/web        Web app (Vite + React + react-chessboard)
```

`packages/core` has no UI or DOM dependencies, so the future Android app (Expo / React Native) can reuse it as is.

## Commands

```bash
npm install
npm run dev        # web app at http://localhost:5173
npm test           # core tests (validates every line is legal)
npm run typecheck
npm run build
```

## Adding openings

Edit `packages/core/src/data/openings.ts`. Each line is a SAN sequence from the start; an optional `|`
marks the ply from which the line's name applies (e.g. the Najdorf after `5...a6`). Every name needs
`en` and `es`. Run `npm test` to validate the moves.
