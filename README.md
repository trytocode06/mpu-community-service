# Quiz It Right

A recycling minigame with two modes:

- **Quiz It Right**: sort items into the right bin. Quiz mode (10 items, against the clock) or Unlimited mode (endless items, 3 lives, streak multipliers).
- **Sort It Right**: fix the mixed-up bins across 5 stages without running out of lives.

## How to play

Open `index.html` in a browser. No build step or server needed.

## Project structure

```
index.html        HTML for every screen
css/base.css      colours, fonts, background, buttons, mode select, modals, admin
css/quiz.css      Quiz It Right game stage, bins, results, leaderboards
css/sort.css      Sort It Right board, stage map, stars
js/translations.js all on-screen text in ENG / BM / 中文
js/i18n.js        language system + top-right language dropdown
js/data.js        bins and items (edit this to add new items)
js/storage.js     saving leaderboards and Sort It Right progress
js/ui.js          shared helpers: screens, animations, drawings, confetti
js/quiz.js        Quiz and Unlimited modes
js/sort.js        Sort It Right
js/admin.js       admin panel
js/main.js        button wiring
js/intro.js       title-screen drop-in animation
```

The scripts are plain `<script>` tags that share variables, so **their order in `index.html` matters**: each file uses things defined in the files above it.

## Notes

- Leaderboards and progress are saved in the browser's `localStorage`, so they are per device.
- The admin password is in `js/admin.js` and visible to anyone who reads the code, so it is only a light lock.

## Languages

The language dropdown (top right) switches between English, Bahasa Melayu and 中文. The choice is saved in `localStorage` under `site_lang`.

- All text lives in `js/translations.js`. Text in `index.html` is tagged with `data-i18n` (text), `data-i18n-placeholder` and `data-i18n-aria`; text the game writes at runtime goes through `setT()` / `setAria()` in `js/i18n.js`.
- Adding an item in `data.js`: also add `"item.<name>"` and `"hint.<name>"` lines to each language in `translations.js`. Until you do, the item shows in English.
- Adding a language: add it to `LANGS` at the top of `translations.js` and copy the ENG block. Missing keys fall back to English.

## Title animation

Tune the speed at the top of `js/intro.js`: `INTRO_DURATION` (ms per layer), `INTRO_STAGGER` (ms between layers), `INTRO_DROP` (px each layer drops). Mark more title-screen elements with `data-intro="4"`, `"5"`… to add them to the cascade.
