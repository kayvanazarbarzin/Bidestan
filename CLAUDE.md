# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

An internal, fully offline corporate portal for شرکت صنایع غذایی بیدستان (Bidestan Food Industries), deployed as static files on Windows Server + IIS on the internal `amgb.local` domain. There is no build step, no Node.js/npm, no backend, no database, and no CDN dependency — everything (fonts, CSS, JS, images, SVGs) is served locally. UI is Persian/RTL using the local **Shabnam** webfont family (`assets/fonts/`).

This is not a git repository. There is no test suite, linter, or package manager — verification is manual (open in Chrome/Edge, check console, check responsive widths).

The repo actually contains three semi-independent sub-projects that share the same asset conventions but are otherwise standalone HTML documents:

1. **Portal landing page** — `index.html` (multi-file, links out to internal systems)
2. **Organizational phone directory** — `tel.html` (multi-file) + `tel-standalone.html` (generated single-file build)
3. **Jalali (Persian) calendar** — `calendar.html` (single self-contained file, CSS/JS inline)

Each has a corresponding spec/context doc at the repo root (`Index.md`, `Tel.md`, `Calendar.md`) written in Persian. **Read the relevant spec file before making non-trivial changes** — they encode firm product decisions (approved URLs, colors, forbidden patterns) that must not be silently changed.

## Architecture

### 1. Portal (`index.html`)

- Data-driven: services/system links live in `assets/js/services.js` as `window.BIDESTAN_SERVICES`, an array of `{ key, title, subtitle, description, url, image|icon, accent }`. Add a new system by appending to this array — do not hardcode cards into the HTML.
- `assets/js/app.js` renders the grid from `BIDESTAN_SERVICES` into `#servicesGrid`, builds inline SVG icons for entries without a logo image, updates the live clock/Jalali date (`Intl.DateTimeFormat('fa-IR-u-ca-persian', ...)`), and sets the footer year.
- All external system links open via `target="_blank" rel="noopener noreferrer"` (required — the portal page must stay open).
- Styling in `assets/css/style.css` — Bidestan green/white/gray corporate palette, no heavy shadows/gradients/animation per `Index.md`.
- Approved internal URLs (do not change without explicit instruction — see `Index.md`): `rahkaran.amgb.local:8008`, `pwkara.amgb.local:8091`, `farzin.amgb.local:8080`, `rahkaran.amgb.local:50071`, `dc.amgb.local/tel.html`, `dc.amgb.local/calender.html`. Note the calendar's public URL is intentionally spelled `calender.html` (typo preserved by design) even though the actual file is `calendar.html`.

### 2. Phone directory (`tel.html` / `tel-standalone.html`)

- Source of truth for development is the multi-file version: `tel.html` + `assets/css/tel.css` + `assets/js/tel-data.js` + `assets/js/tel-app.js`.
- Contact data lives in `assets/js/tel-data.js` as `window.BIDESTAN_CONTACTS`: `{ id: number, name, unit, title, phone }` (all fields string except `id`). Empty values are allowed and rendered as `—`. Records sharing a phone number must **not** be auto-merged. Data provenance/QA counts are tracked in `Tel.md` — update that doc's counts when the contact list changes.
- `assets/js/tel-app.js` implements search/filter (over name, unit, title, extension), a persian/arabic-digit- and ی/ي, ك/ك-insensitive `normalize()` for matching, desktop `<table>` vs. mobile card rendering, print-current-results, and clipboard copy with an HTTP-safe fallback (no HTTPS `navigator.clipboard` assumption).
- **`tel-standalone.html` is a generated build artifact — never hand-edit it.** Regenerate it after touching `tel.html`, `tel.css`, `tel-data.js`, or `tel-app.js` via:
  ```powershell
  Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
  .\tools\build-tel-standalone.ps1
  ```
  The script (`tools/build-tel-standalone.ps1`) inlines the CSS/JS and base64-embeds the Shabnam fonts (woff2 only) and the Bidestan logo as data URIs, guarding that the output path stays inside the repo root. It matches specific `<link>`/`<script src>` marker tags in `tel.html` and will throw if they're missing/renamed — keep those tags intact.

### 3. Calendar (`calendar.html`)

- Fully self-contained single HTML file (~2650 lines): `<style>` block then `<script>` block, no external JS/CSS files. There is no standalone-build step for this one — it already is one.
- Two independent display modes toggled client-side without reload: **تقویم رسمی** (official calendar — holidays/observances) and **تقویم کاری سازمان** (company work calendar). Mode never touches storage (no localStorage/sessionStorage/cookies/IndexedDB — forbidden by spec).
- All Jalali (Persian solar) date math is computed exactly (proper leap-year rules, no approximations) — see `Calendar.md` §9–10 for the invariants tests must hold (e.g., 1 Farvardin 1405 = Saturday, 1399 is leap, 1400 is not). Week numbers are Jalali-native (week starts Saturday), not ISO/Gregorian week numbers.
- Two clearly delimited config blocks near the top of the `<script>` (~line 1284 and ~1355), meant to be hand-edited by IT staff without touching rendering logic:
  - `COMPANY_CALENDAR_CONFIG` (~line 1288): `weeklyHolidays` (day-of-week indices, 0=Saturday..6=Friday; Friday(6) is the default weekly holiday, Thursday is a workday by default), `companyHolidays`, `workingExceptions`, `thursdayShiftSchedule`, `yearRange`. Dates use `"YYYY/MM/DD"` format.
  - `OFFICIAL_CALENDAR_DATA` (~line 1355): per-year `{ holidays: [...], events: [...] }`. **Never approximate/guess lunar (Hijri-derived) holidays for a year without a verified dataset** — if a year's data is absent, show no holidays for it and surface the "اطلاعات مناسبت‌های رسمی این سال در سامانه تعریف نشده است" message rather than inventing entries.
  - Rule precedence for a given day's status: Working Exception > company holiday > weekly holiday > normal workday.
  - Invalid config entries (bad month/day, 30 Esfand in a non-leap year, wrong format) must be validated, logged, and skipped — never crash the calendar.
- "بازگشت به پرتال" (back-to-portal) button must link to `http://dc.amgb.local`.

## Cross-cutting conventions (apply to all three sub-projects)

- No CDN, no Google Fonts, no Bootstrap/Tailwind CDN, no external network requests of any kind — this must remain true at runtime, verify via DevTools Network tab if unsure.
- No `eval()`, minimal inline event handlers, no secrets/credentials/API keys anywhere in the front-end.
- Persian/RTL first (`lang="fa" dir="rtl"`), but keep Chrome/Edge compatibility.
- Respect `prefers-reduced-motion`.
- Shabnam is the only font family; load order is woff2 → woff → ttf via `@font-face`, weights 400/500/700 (Thin/Light also available in `assets/fonts/`).
- IIS deployment is a straight file copy — Application Pool should be "No Managed Code". If font MIME types 404/500 on IIS, the fix is IIS MIME-type config (`.woff2` → `font/woff2`, etc.), not app code.

## Manual verification checklist

There is no automated test runner. Before considering a change to any of the three pages done:

- Open the changed page directly in Chrome and Edge; confirm zero console errors/warnings.
- Confirm no network requests leave the machine (offline-capable).
- Check responsive breakpoints — the phone directory spec (`Tel.md`) calls out 375/390/520/768/1024/1440px widths with no horizontal scroll.
- For `tel.html` changes: rerun `tools/build-tel-standalone.ps1` and re-verify `tel-standalone.html` has no dangling references to local files (it must be fully self-contained).
- For `calendar.html` changes: re-check the Jalali date invariants in `Calendar.md` §28 (leap years, month lengths, Nowruz weekday, week numbering, mode switching without reload).
