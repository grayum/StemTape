# StemTape

**A little tape. A clear plan.**

**[Open StemTape](https://stemtape.cc/)** — a free, browser-based cycling cue sheet maker for your stem or top tube.

Plan your food, drinks and route reminders, size the strip to your bike, then print it. Your ride plans stay in your browser: editing, storage, imports, exports and printing happen locally. There are no accounts or application analytics.

The hosted app runs on **GitHub Pages behind Cloudflare**. Docker, Traefik and standalone VPS examples remain available for self-hosting.

**Current app version: v0.10.1.** Current `main` also includes the Crown and Chequered flag additions and the general-purpose Flag label, merged without a version bump. Use current `main` for all features described here. Release history and compatibility details are in [CHANGELOG.md](CHANGELOG.md) and [UPGRADE.md](UPGRADE.md).

## Make a cue sheet

1. Choose a preset or start a custom plan, then give your event a name.
2. Enter distances and cues. **Nutrition plan** also supports elapsed **h:mm**, with separate distance and time lists. Kilometres and millimetres are the defaults; miles and inches are available.
3. Choose icons and colours, add or hide columns, and adjust alignment.
4. Under **Layout & print settings**, enter the usable width and length of your stem or top tube. Adjust spacing, headers, grid and optional footer while checking the live preview.
5. Print at **Scale 100% / Actual size.** Measure the printed **50 mm calibration line** before cutting and fitting the strip.

Use **Fit width to content** under Sheet size to make the strip as narrow as its displayed contents allow, up to your configured maximum. It keeps font size, configured length and stored column shares unchanged. When the contents need more than the maximum, normal column shares and wrapping apply. Leave it off to use the full configured width.

## Included in StemTape

- Multiple saved events, with duplication and deletion.
- Built-in Nutrition plan, Route notes, Custom and **Tour of Flanders** presets, plus personal presets.
- Per-plan **Undo/Redo**, row duplication, mouse/touch dragging and keyboard reordering.
- Text, number, distance and symbol columns, with visibility, relative width shares, bold text and **Auto / Left / Centre / Right** alignment.
- Optional Note/Location column, **Icon + text / Icon only** cue display, and content-fit sheet width.
- Monochrome or individually coloured cue icons; **None / Row lines / Full grid**.
- Shared preview/print layout, rotation, remembered bike dimensions and an optional printed footer.
- A4/Letter printing, browser Save as PDF, copies, cut marks and a calibration scale.
- CSV import/export, tab-separated spreadsheet paste and complete JSON backup/restore.
- Light, Dark and System themes; bundled fonts, icons and branding assets.
- Save-status and recovery feedback when browser storage is unavailable or data cannot be accepted.

### Events and presets

An **event** is an editable ride plan. A **preset** is a reusable starting point; choosing one creates an independent plan.

Event names and preset names are checked separately, ignoring surrounding whitespace and case. Two new events cannot share a name, nor can two new presets; an event and a preset may share the same name. Older backups with duplicate names remain usable with distinguishing display labels.

**Save as new preset…** creates a personal preset and associates the plan with it. **Update preset…** confirms replacement of that associated preset while preserving its name; renaming is a separate action. One previous preset revision can be recovered. Preset changes are separate from plan Undo/Redo, and built-in presets are protected.

The Tour of Flanders preset contains 19 supplied distance cues with a visible Location column. It is an editable example, not a verified current official route. Nutrition examples are illustrations, not dietary recommendations.

### Cue icons and colours

The picker includes food, drink, terrain and route symbols, including:

| Cue | Suggested use |
| --- | --- |
| **Crown** | One neutral symbol for KOM/QOM; write the wording you prefer in the cue text. |
| **Flag** | A general marker. This is the existing plain flag, formerly labelled Finish. |
| **Chequered flag** | A distinct finish or racing marker, without embedded words. |

Choose **Default / monochrome, Blue, Orange, Green, Red or Purple** per row. Colours fill icon interiors beneath dark details where the artwork allows; Feed zone uses coloured strokes. Default is consistently monochrome, including Banana. Bar, Bottle/Bidon and Gel are upright.

Under **Columns**, set the cue column to **Icon only** to hide its text in preview and print while keeping that text editable and exportable. Combine this with **Fit width to content** for a compact strip. Choosing None leaves that cue cell blank in icon-only mode.

Symbols use bundled Lucide and original StemTape vector artwork. Pasted Unicode emojis/text use your system's fonts and can look different across devices and printers. No external icon or font service is required.

### Undo, duplication and cue ordering

Undo/Redo covers completed edits to the active plan. Each plan keeps up to 20 actions within a shared session memory limit; large plans may retain fewer. Switching plans retains their histories, but reloading clears them. History is not saved in localStorage or exported.

Outside text fields and dialogs, use **Cmd/Ctrl+Z** and **Cmd/Ctrl+Shift+Z**; **Ctrl+Y** also works on non-Mac systems. Text fields keep native text undo. Correct or cancel invalid drafts before changing plans or using Undo/Redo.

**Duplicate row** inserts an independent copy immediately after its source, retaining distance/time, colour and hidden values. It does not sort and can be undone as one action.

Editing the primary distance or time sorts cues when you leave the field or press Enter. Manual ordering then persists until the next valid position edit or **Sort**. Equal positions retain their order; text and symbol edits do not sort.

## Data and privacy

Plans are stored in the current browser's **localStorage**, not uploaded to a server. Domains, browser profiles and browsers have separate storage; clearing site data removes plans. Export complete JSON backups regularly, especially before upgrading, changing devices or clearing browser data.

GitHub Pages and Cloudflare process normal hosting requests and connection metadata. Cloudflare Network Error Logging is disabled for the hosted service; that does not eliminate provider logs or other hosting data processing. StemTape adds no tracking scripts, analytics or CDN dependencies. See [SECURITY.md](SECURITY.md) for the security boundary and private vulnerability reporting.

The complete stored library and imported files share a **2,000,000-byte UTF-8 limit**. Limits include **30 events, 20 personal presets, 200 rows per mode and 8 columns per event**. Changes beyond the limits are rejected without truncation. Unreadable or incompatible saved data is protected and offered for recovery. If a valid edit cannot be saved, the app reports **Not saved**; export your in-memory data before leaving.

StemTape does not import GPX, detect routes or climbs, calculate nutrition recommendations, or sync plans between devices.

## Import, export and backups

| Format | Use it for | Important limits |
| --- | --- | --- |
| **Complete JSON** | Backing up or moving your whole library: all events, both cue lists, hidden values, columns, layout, personal presets/recovery and preferences. | Restore replaces the library after confirmation; session Undo/Redo is excluded. |
| **CSV** | Exchanging the active cue list with a spreadsheet or another current StemTape installation. | Includes positions, icons, colours and visible data columns; omits hidden content, the other mode, presets and layout settings. It is not a complete or lossless backup. |
| **Spreadsheet paste** | Importing tab-separated cue data. | Uses the same cue-data validation; does not restore a library or print settings. |

Distance CSV example:

```csv
distance_km,icon,Fuel
20,banana,Banana
40,bottle,Drink
```

Elapsed-time CSV example:

```csv
time,icon,Fuel
0:30,bar,Bar
1:00,gel,Gel
```

Use a point as the decimal separator and quote text containing commas. Supported icon keys are `banana`, `bottle`, `bar`, `gel`, `smile`, `mountain`, `feed`, `flag`, `coffee`, `warning`, `cobbles`, `ricecake`, `can`, `neutral`, `litter`, `crown` and `checkered`, or an empty field for None. Softdrink keeps the key `can`; Flag keeps `flag`. Unknown keys are rejected.

CSV positions remain cumulative even when the preview shows remaining distance. The primary position and icon fields are always exported; visible data columns follow their displayed order. StemTape adds validated metadata where needed for colours, distance units and column roles. CSV does not preserve every type, exact string or numeric precision; use JSON for complete backups.

**Keep a pre-upgrade JSON backup before rollback.** Older builds can reject new icon keys or Auto alignment, or discard newer settings. In particular, builds from before the cue-icon update cannot read `crown` or `checkered`, even if they also identify as v0.10.1. See [upgrade and rollback compatibility](UPGRADE.md).

## Print workflow

Measure the **usable surface**, not the nominal stem length. Preview and print use the same layout. Overflow warnings block the app's Print action until the contents fit; StemTape never silently reduces font size. The default is 11 pt, with a minimum of 8 pt.

In your browser's print dialog, choose **Scale 100% / Actual size**, disable browser headers/footers and avoid Fit to page. Use that dialog's Save as PDF option if desired. Each requested copy gets its own page, with cut marks and a 50 mm scale.

Check the physical scale and readability on your own printer. Colour and emoji appearance depend on browser, font and printer support; greyscale output may differ from the screen.

## Start on your laptop

Python 3 and a modern browser are sufficient. No npm installation or application build is needed.

From a fresh checkout:

```sh
git clone https://github.com/grayum/StemTape.git
cd StemTape
python3 scripts/serve.py
```

Open **http://127.0.0.1:8080/**. Serve the app over HTTP rather than opening `index.html` directly: it uses ES modules. This development server binds to loopback and is not intended for public hosting.

For **sbx / nested Docker previews**, read [LOCAL-DEVELOPMENT.md](docs/LOCAL-DEVELOPMENT.md) first. Preserve existing forwarding and verify the source worktree and served assets before replacing a preview. The established laptop URL is **http://127.0.0.1:18080/**, forwarded to sandbox port **8080**, then container port **8080**. Laptop and sandbox loopback addresses are different; an internal HTTP check does not prove laptop access.

## Optional Docker development and self-hosting

For a fresh, direct-laptop Docker setup, copy the examples once into private configuration files:

```sh
cp docker-compose.example.yaml docker-compose.yaml
cp .env.example .env
docker compose -f docker-compose.yaml config --quiet
docker compose -f docker-compose.yaml up --build -d
```

The example publishes **http://127.0.0.1:8080/**. For an existing installation, preserve your private `.env` and `docker-compose.yaml` instead of overwriting them. The default image tag in `.env.example` is for local testing; resolve and scan an immutable base-image digest for production.

For an existing **Traefik** proxy, remove the local `ports` block, enable all three marked Traefik sections, and configure the domain, network and resolver in your private `.env`. A separate Caddy/VPS example is also supplied. Follow [DEPLOYMENT.md](docs/DEPLOYMENT.md) for the complete setup.

Only `dist/` is the browser application. Self-hosters must [replace or omit the production-specific canonical, sharing and sitemap URLs](docs/SEARCH-VISIBILITY.md#self-hosting-urls) and customize `security.txt`; private environment variables do not rewrite these static files.

## Checks

Node **22+** is required for the dependency-free data tests and syntax checks:

```sh
npm test
npm run check
```

To run the same root and project-path Chromium checks used by CI, first install the QA-only dependency and browser:

```sh
npm install --no-save --package-lock=false playwright@1.62.1
npx playwright install --with-deps chromium
sh scripts/browser-checks.sh
```

The script starts its own servers on loopback ports **8080 and 8081**; use free ports in an isolated checkout/environment rather than stopping an existing preview. Screenshots, PDFs and diagnostics go into ignored `artifacts/`. Assertions do not replace visual inspection. Firefox and manual print checks are recorded separately in [VALIDATION.md](docs/VALIDATION.md).

After building the local Docker image, its smoke check is:

```sh
sh scripts/container-smoke.sh stemtape:0.10.1
```

Run it with your actual image tag if different. The current cue-icon review records **118 passing Node tests**, Chromium coverage at `/` and `/StemTape/`, focused Firefox checks, PDF inspection and container checks. These are dated results, not a claim that every browser, device or printer is covered. See [the cue-icon review](docs/REVIEW-cue-icons.md) and [validation record](docs/VALIDATION.md) for evidence and remaining limits.

## Repository workflow

Read [AGENTS.md](AGENTS.md), [SECURITY.md](SECURITY.md) and [ARCHITECTURE.md](docs/ARCHITECTURE.md) before contributing. Work on an isolated branch and submit a pull request. Keep private `.env`, deployment overrides, runtime data, credentials and personal cue sheets outside version control.

CI validates pushes and pull requests. The separate **Test on GitHub Pages** workflow is manually dispatched on `main`, runs validation, publishes only the checked `dist/` artifact and requires the canonical destination `https://stemtape.cc`. Merging a PR does not deploy the site automatically.

The [Pages operations guide](docs/GITHUB-PAGES.md) covers deployment, DNS/TLS, Cloudflare header/cache rules and rollback. The former production VPS is turned off; Docker/VPS instructions describe optional self-hosting. [Search visibility](docs/SEARCH-VISIBILITY.md) covers static metadata, robots/sitemap handling and Search Console.

## Licensing and credits

The repository does not yet include a first-party project license. Bundled third-party assets retain their own notices: [Lucide](dist/assets/LUCIDE-LICENSE) and [DejaVu fonts](dist/assets/FONT-LICENSE).

[StemTape](https://github.com/grayum/StemTape) is developed and maintained by [Graham van der Wielen](https://grahamofthewheels.com/).

Created with assistance from ChatGPT & Codex (OpenAI).
