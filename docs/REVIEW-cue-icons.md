# Cue icons: Crown, Flag and Chequered flag — unreleased review

## Source and supplied material

Reviewed in the existing `stemtape-dev` sbx environment on 2026-12-18.
Origin is `git@github.com:grayum/StemTape.git`. The requested
`git fetch --prune origin` failed over SSH; a command-scoped transport override
then fetched successfully without changing the configured remote:

```sh
git -c url.https://github.com/.insteadOf=git@github.com: fetch --prune origin
```

Freshly fetched `origin/main` is
`5eb5fc4e6e4f8bac6537ee55492e7e6c5ce14b89`, application **0.10.1**.
This happens to equal the supplied patch's historical base. The review worktree
was created directly from that ref on **`chore/cue-icons`**, at
`/Users/graham/Projects/StemTape/stemtape-cue-icons`. No local `main` branch existed
in this sandbox clone. The host's read-only main, original dirty README checkout,
other branches/worktrees, private configuration and backups were preserved.

Archive: `/run/sandbox/source/stemtape-cue-icons-review.zip` (the read-only host
source mount, located before changing directories). SHA-256:
`8379d88a5790ff9180ae000ded6929e7a4527060a7ae80f46143ad7c84fa8716`.
It was extracted outside `dist/` to
`/tmp/stemtape-cue-icons-review-pxei6i0v`. The review notes, patch and preview
were treated as candidate material. `git apply --check` passed before application;
no changed-file copies overwrote application files. The checks below replace the
archive's provisional validation claims.

## Behaviour and compatibility

- Crown (`crown`) is one neutral symbol for KOM/QOM, with no embedded letters.
  Wording remains ordinary editable cue text.
- Flag retains the existing `flag` artwork and key. Only the picker label changes
  from Finish to Flag. Built-in presets and user text, including Finish, stay intact.
- Chequered flag (`checkered`) is distinct original artwork on the same 24-unit
  canvas. Fixed alternating cells remain visible in monochrome and every palette
  colour; both new symbols have audited interior fills and contrasting details.
- None stays first, followed by alphabetical display labels. No runtime dependency,
  external artwork, network request, CSP exception, schema or release version change.

Existing plans load without conversion. Both modes, CSV, complete JSON, personal
presets and their recovery revisions accept the new keys. **Older releases reject
records containing either key**, including keys in inactive plans or preset
revisions. Against unchanged v0.10.1 at the verified base, tests confirmed startup
recovery leaves original storage bytes intact, its original-data download matches
those bytes, and rejected JSON/CSV imports preserve existing plans. No substitution
or data discard is introduced. Keep a pre-update complete JSON backup for rollback.

## Changed files

- `dist/icons.js`, `dist/icon-fills.js`: fixed original artwork and audited fills.
- `dist/core.js`: two additional explicit accepted symbol keys.
- `dist/app.js`: picker labels and Help, including rollback compatibility.
- `README.md`, `UPGRADE.md`, `CHANGELOG.md`: supported keys, pending behaviour and
  older-release limitations; changelog explicitly unreleased.
- `docs/ARCHITECTURE.md`, `docs/VALIDATION.md`, `docs/LOCAL-DEVELOPMENT.md`, this file:
  implementation boundary and evidence from this review.
- `tests/core.test.mjs`: both-mode JSON/CSV, unchanged flag text, all-colour preset
  update/recovery round trips.
- `tests/cue-icons-browser.mjs`: focused picker, keyboard/focus, colour/history,
  duplication in both modes, responsive themes, grids/alignment, fitted/icon-only
  rendering, print identity, palette screenshots and PDFs. Elapsed-time fixtures
  use valid minutes rather than distance values.
- `tests/cue-icons-native.mjs`, `tests/cue-icons-zoom.mjs`,
  `tests/cue-icons-rollback.mjs`: real browser runner, actual zoom and older-app
  import/recovery checks.
- `tests/browser.mjs`, `tests/v090-refinements.mjs`: run new checks and cover all
  17 selectable artworks rather than a fixed count of 15.

## Obtained validation

- **PASS: 118 Node tests**, `npm run check`, syntax checks of the four new browser
  modules, and `git diff --check`.
- **PASS: `scripts/browser-checks.sh`**, full Chromium suite at `/` and
  `/StemTape/`, plus project-path assets/fonts/navigation/meta-CSP checks.
- **PASS: focused native Firefox 153.0** at `/StemTape/` and the Docker root URL.
  This launches the installed Firefox executable through Playwright, with no
  Chromium substitution or user-agent spoofing. Firefox PDF generation is not claimed.
- **PASS: focused Chromium 151.0.7922.34** against the Docker preview, including
  the expanded duplication, grids/alignment and palette tests.
- **PASS: actual Chromium browser zoom 2.0**, using the existing local extension
  method (`chrome.tabs.setZoom` / `getZoom`), measured 720 CSS px / DPR 2 in a
  1440 px window. Both themes, keyboard selection/focus, new symbols, palette,
  Undo/Redo, full grid and fitted preview pass against Docker. This is browser
  zoom, not CSS scaling or a viewport simulation; Firefox zoom is not claimed.
- **PASS: rollback checks** against a separate unchanged v0.10.1 snapshot served
  locally: both keys rejected in active/inactive plans, presets and recovery;
  original-data download byte equality; rejected JSON/CSV preserve stored plans.
  Existing complete plans round-trip byte-for-byte through the older validator.
- **PASS: actual browser-generated PDFs and visual inspection.**
  `artifacts/cue-icons-chromium-palette.pdf` contains all three symbols in Default,
  Blue, Orange, Green, Red and Purple at the normal 11 pt icon size, on a
  configured 68 × 180 mm sheet. Four additional PDFs cover icon-only/text and
  fitted/full width combinations. PDF vector inspection measures the unchanged
  50 mm scale as **49.99948 mm**; the one-page A4 media box measures approximately
  209.889 × 297.011 mm (Chromium rounding). The PDF page and enlarged artwork
  were rasterized and visually inspected. Crown points and alternating checks
  remain distinct. Desktop/mobile light/dark picker, palette, sheet and 200% zoom
  screenshots were also visually inspected; narrow dialogs scroll vertically.
- **PASS: image build, container-smoke on separate sandbox port 18081, Nginx
  syntax, healthy container, `/healthz`, and all 39 served files byte-for-byte.**
  Docker reports that this kernel cannot enforce a swap limit; memory limits and
  the other configured container restrictions remain. The existing Dockerfile
  also warns about an empty default base ARG; the build supplied the pinned digest.

Logs and screenshots/PDFs are in ignored `artifacts/`, including
`cue-icons-*.log`, `cue-icons-firefox-*`, `cue-icons-chromium-*` and
`cue-icons-zoom-200-*`. Review the PDF at Actual size; a raster preview cannot
establish printer scaling.

Focused checks can be repeated using the existing external development-only
Playwright installation (or the README's installation instructions):

```sh
PLAYWRIGHT_MODULE=/tmp/stemtape-review-tools/node_modules/playwright \
  BASE_URL=http://127.0.0.1:8080/ node tests/cue-icons-native.mjs
PLAYWRIGHT_MODULE=/tmp/stemtape-review-tools/node_modules/playwright \
  BASE_URL=http://127.0.0.1:8080/ node tests/cue-icons-zoom.mjs
```

The native runner defaults to Firefox; set `STEMTAPE_BROWSER=chromium` to run
Chromium. Rollback checks require `STEMTAPE_PREVIOUS_BASE` pointing to an unchanged
local v0.10.1 server; never point them at production.

## Preview and remaining checks

Image **`stemtape:cue-icons-review`** was built from this worktree using the existing
pinned base `nginx@sha256:970364228b1e4f932abc22d321932816782cca8a20b85a77552a7cfe9acfb3b5`.
Resulting image ID:
`sha256:77aadb9d383eda5cfa88ecaa59cd095d72b144f946b3c4fe563f593568632536`.
No preview was running initially. The identified former `stemtape-review-http`
(v0.6.1), its read-only HTTP config and port mapping were inspected. That stopped
container and all previous images/containers were retained. New container
**`stemtape-cue-icons-preview`** reuses
`/tmp/stemtape-v061-loopback-http.conf` read-only and the established
**0.0.0.0:8080 → container 8080** publication. No production config changed.

Laptop forwarding remains **127.0.0.1:18080 → sandbox 8080**, review URL
**http://127.0.0.1:18080/**. No host command or forwarding change was executed.
Host `sbx` is unavailable inside this sandbox. Current laptop router state and
fresh laptop/browser access are unverified; internal success does not prove them.
There is no evidence requiring forwarding repair, so no replacement mapping is proposed.

The owner accepted the cue-icon update and requested a commit. This does not
establish additional browser, laptop reachability or print evidence. Physical
printing remains the owner's manual check and is non-blocking by instruction.
No new production TLS/host-routing tests, full secret scan, image vulnerability
scan, screen-reader audit or exhaustive device coverage were performed. These
notes authorize no release; required release gates remain applicable separately.
Release version/tags remain unchanged. The initial handoff was uncommitted; the
owner subsequently authorized committing the accepted change. Nothing was
pushed, merged, tagged, published or deployed to production, and no Cloudflare/DNS
settings changed.
