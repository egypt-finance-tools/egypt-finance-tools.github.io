# Loan Calculator

Zero-build, fully offline loan calculator (v2.9.1). Vanilla JS, no CDN,
no analytics, no data leaves the device. English + Arabic (RTL).

## Launch modes — pick one, they are not the same app

| Mode | How | What works |
| --- | --- | --- |
| Desktop, zero-dependency | `Launch App.vbs` or `launch.bat` — opens `index.html` via `file://` | Calculator, history, exports. **No** service worker, install, offline cache, or share links (`location.origin` is `"null"` on `file://`). |
| Local PWA | `launch-server.bat` (needs Python) or any static host — `http://localhost:8000` | Everything above, plus install, offline, and update checks. |
| Hosted PWA | Serve the folder over HTTPS | Full PWA. |

Do not expect PWA behaviour from the `file://` launchers — browsers
forbid service workers there. That is a browser rule, not a bug.

## Run the tests

```sh
node /tmp/run_tests.js   # logic suite: 332 assertions, js/logic.test.js
```

Or open `js/logic.test.html` in a browser. The Node harness loads
`js/logic.js` + `js/dateinput.js` in a VM and calls `runAllTests()`.

## Release checklist

1. Bump `js/version.js` (`APP_VERSION`) — the service worker cache
   name follows it automatically.
2. Run the test suite above — it must be 332/332 before release.
3. Update the version + date in `STATE_MODEL.md` / `COMPLIANCE.md`.
4. Zip only the live app files. Exclude `graphify-out/`, `scratch/`,
   and `js/*.test.html` (kept in the repo, not in the release zip).
   `_backup_original/` was deleted in 2.9.1 — git is the backup now.

## Notes

- Pinch-zoom is locked on phones (user choice, to preserve the phone
  layout) and enabled on desktop. See the conditional viewport meta
  in `index.html` and the gated touch/gesture blockers in `js/app.js`.
- `manifest.json` `theme_color` (#4f46e5) is the brand colour for the
  install splash. The page's `<meta name="theme-color">` is dynamic
  (#f9fafb light / #020617 dark) and follows the page background —
  the difference is intentional.
- `graphify-out/` is local agent-analysis output, not runtime code.
  It is git-ignored and stays on disk.
