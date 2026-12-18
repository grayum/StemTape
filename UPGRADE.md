# Pending cue icon update

Existing `flag` cues retain their key, artwork and text. Only their picker label
changes from Finish to Flag. No saved plan or bundled example is rewritten.
Crown uses `crown`; Chequered flag uses `checkered`. Both are fixed local artwork
and use the existing row/colour model, with no storage or CSV schema change.

Older releases reject the new keys in CSV imports and complete saved state/JSON,
including events and personal preset revisions. Retain a pre-update complete JSON
backup before rollback; do not overwrite the only current backup. Existing plans
that do not use the new symbols retain their previous compatibility. No automatic
conversion between plain and chequered flags is performed.

# Upgrade to 0.10.1 (review candidate)

This patch changes static page metadata, introductory copy and crawl/share files.
Storage/schema, import/export formats and print rendering are unchanged from 0.10.0.
Keep existing browser data, JSON backups and private self-hosting configuration.
Self-hosters should [replace or omit production-specific URLs](docs/SEARCH-VISIBILITY.md)
before serving their copy. Deployment remains separately authorized and gated.

# Upgrade to 0.10.0 (accepted review)

Export and retain the original complete JSON before upgrading. Schema/key remain
v1 / `stemtape.v1`; no new numbered migration. Column `align` accepts only `auto`,
`left`, `center`, `right`. New columns use Auto (numeric/distance/time right,
text/symbol left). Absent alignment defaults to Auto; saved explicit values are
retained without inferring whether the user chose them. Unknown values, including
null, reject the complete import/stored record, preserving original data through
the existing recovery path; styling is never interpreted as CSS.

JSON, duplicates, preset templates/previous revisions and plan Undo/Redo preserve
alignment by stable column ID. CSV omits alignment/layout and still carries ordinary
independent rows with v0.9.0 colour metadata. No format change to CSV.

**Rollback limitation:** the v0.9.0 validator rejects `auto`; do not serve an older
app against current browser state or assume it can restore a v0.10.0 backup.
Preserve current JSON and use a separate browser profile/origin to verify older
software with a compatible pre-upgrade backup before switching. Explicit
left/center/right values already existed, but older rendering does not align the
complete icon/text group in the same way. No promise of lossless older-version
layout support. Duplicated rows themselves are ordinary existing-format rows.

The exact v0.9.0 failure paths were exercised against its actual local app:
Auto alignment in any active/inactive event, preset template or previous revision
makes `parseState` reject the **entire** record. Startup protects the original raw
localStorage and opens fallback/recovery; JSON import rejects before a restore
confirmation, leaving the current library untouched. JSON export itself on
v0.10.0 works normally. v0.9.0-generated CSVs and its new-plan defaults do not
introduce Auto; CSV never carries alignment. This is an older-validator constraint,
not a server or browser-specific error.

Optional column `cueDisplay` accepts `icon-text` / `icon-only` (absent = icon/text).
Only the stable primary cue-column role uses it. Optional layout `fitWidth` is a
strict boolean (absent = off). Invalid recognized settings reject the whole record
through protected recovery. Existing records acquire no extra fields on load.
JSON, duplicates, presets/recovery and Undo/Redo retain these settings. CSV keeps
visible cue-cell text even when Icon only hides it in print, but omits display,
alignment and content-fit settings. Hidden-column CSV rules remain unchanged.

Earlier **development-preview** `column.widthMode` is obsolete: validation discards
it from every plan, preset and previous revision, like other unknown metadata.
It cannot affect layout or automatically opt into plan-wide fitting. Stored column
shares, text and dimensions remain intact. Retain an original JSON if that earlier
preview setting matters; normalized saves/exports omit it. There is no per-column
automatic-width control. Fitting never writes effective dimensions into the plan.

With **all** alignment values left/center/right, v0.9.0 accepts JSON containing
`cueDisplay` / `layout.fitWidth`, but validation drops them. Its startup shows cue
text and full configured width / old relative shares; its next save/export loses the settings while
retaining cue text. This was checked through startup, JSON restore confirmation
and save, not inferred from a schema number. Auto alignment takes precedence and
rejects the whole record as above. Use complete originals and a separate test
profile before rollback; never overwrite the only backup.

Duplication validates the whole-library UTF-8 budget and 200-row mode limit.
Invalid drafts block it; accepted field edits finish before the copy is made.
Budget/validation rejection rolls back the copy; localStorage failures retain
valid in-memory changes/history with truthful Not saved status and JSON export.
No preset association or history boundary changes.

---

# Upgrade to 0.9.0 (review candidate)

Preserve complete JSON originals before upgrading. Schema version/key remain v1
and `stemtape.v1`. Optional row `iconColour` accepts only default/blue/orange/green/
red/purple; absent means monochrome. Optional layout `grid` accepts only none/rows/
full. Absent grid uses the old row-line appearance; a legacy boolean `lines` maps
true to rows and false to none. This base had unconditional row separators and no
saved line control. Load does not add styling bytes to legacy exact-budget data.
Unknown styling values reject import/storage validation with useful errors, keeping
original data protected; there is no silent normalization to another colour.

Colours/grid are included in complete JSON, duplicates, personal templates and the
one previous revision, and the unchanged atomic save/UTF-8 budget path. They are
plan Undo/Redo actions; preset recovery itself stays outside history. Remembered
bike dimensions do not acquire styling preferences.

Coloured CSVs add the reserved header `stemtape:column:["icon-colour",1]` immediately
after icon, with a stable palette ID per row. All visible user-column data stays
aligned after it. Old CSVs import as monochrome; entirely monochrome exports omit
the new column. Grid remains JSON/preset layout metadata, absent from CSV.

**Tested rollback limitation:** the actual v0.8.0 validator drops new colour/grid
fields when re-saving JSON, and its CSV importer rejects the new metadata tuple.
Older applications must not be used to edit the only copy of styled plans.
Export complete JSON and retain originals; test older code only on copies in an
isolated profile. No automatic downgrade or lossless older-version round trip is
claimed. Earlier preset/association rollback limitations still apply.

The visual follow-up adds audited fill layers for selected colours, keeps Feed
zone as coloured strokes and removes the default Banana yellow treatment.
Shared 0.8 mm cell insets replace uneven offsets across grid modes; unusually
tight existing columns may wrap differently or need explicit adjustment.
Dimensions/fonts are never silently changed and overflow still blocks printing.
No additional persisted fields or format changes are needed for these refinements.

Printing remains client-side, with exact-colour CSS hints already present in the
print stylesheet. Browser/printer options, ink and greyscale output can alter
colours. Shapes/text remain independent identifiers; check physical dimensions
and the printed 50 mm scale. Final user-reported manual preview acceptance on
**2026-10-19** includes Bar/Gel/Bottle upright at 0°. Physical printing remains
unverified and is not a release gate at the user's request.

# Upgrade to 0.8.0 (review candidate)

Export complete JSON and preserve originals before updating. Schema v1 and key
`stemtape.v1` remain; legacy personal presets load unchanged and receive stable
identity only on successful use. New optional IDs, plan associations and one
previous preset revision are included in complete JSON, within the existing
2,000,000-byte UTF-8 budget. CSV cannot preserve these fields. Duplicate/dangling
references reject imports; whole-library restore replaces rather than merges.

Event names and preset names have separate trimmed, case-insensitive uniqueness
rules for new names and renames. Existing duplicate names and complete backups
remain valid, with numbered selector labels; restore never silently renames them.
Creating, duplicating, applying presets and importing CSV/spreadsheet data suggests
a checked unique event name. CSV still carries no preset association. Undo/Redo
name conflicts preserve the plan and history; free the name on the other plan,
then retry. Content updates keep the preset name; explicit preset renaming changes
no saved event names or template contents.

Preset update/recovery/deletion requires a successful atomic storage write;
failure leaves both versions and plan links unchanged. Ordinary plan edits and
Undo retain their existing valid-in-memory/Not saved behavior. See the
[preset design and recovery instructions](docs/REVIEW-v0.8.0.md).

**Rollback limitation:** v0.7.0 drops the new optional metadata when it saves and
rejects plans whose built-in key is `flanders`. It cannot losslessly round-trip
v0.8.0 state. Preserve the original v0.8.0 JSON and test copies in an isolated
profile before serving older code at the same origin. Do not clear protected
browser data to make an older app start. No automatic downgrade is implemented.
User-reported final manual preview acceptance is dated 2026-10-18, including the
final button layout and bundled Tour of Flanders preset. This preparation neither
deploys nor verifies production, physical printing or exhaustive device/accessibility
coverage. The preset is bundled local JavaScript, with no runtime CSV or /tmp dependency.

# Upgrade to 0.7.0 (review candidate)

The user confirms v0.6.2 is deployed and working. This candidate adds in-memory
Undo/Redo; no schema migration, storage-key change or data reset is needed.
Export complete JSON and preserve backups before any separately authorized update.
History is not a backup: reload/closing the tab loses it, successful library
restore clears it, and memory pressure evicts older actions. Switching plans
retains their separate histories. See [history scope](docs/REVIEW-v0.7.0.md).

Valid Undo/Redo changes follow the normal save path. If storage fails, the restored
plan remains in memory, status says Not saved, and JSON export remains available.
A failed whole-library restore instead retains the previous plans and histories;
it is only accepted after a successful atomic storage write. Invalid drafts must
be corrected or explicitly cancelled before applying history.

Rollback to v0.6.2 introduces no new saved fields; session history will be lost.
Keep the same browser origin and verify backups/compatibility before rollback.
Older-version limitations below still apply. Preparation is not deployment or a
physical-print pass; outstanding release gates remain recorded in validation.

# Upgrade to 0.6.2 (review candidate)

Focused artwork, layout and text polish from v0.6.1. No state/schema, storage-key,
CSV/JSON, sorting, save-protection or physical sheet-dimension changes. Bidon keeps
key `bottle`; its shared artwork rotates 45° clockwise. No data migration or reset
is needed. Export complete JSON and preserve current backups before any separately
authorized deployment or rollback. v0.6.1 adds no rollback data-loss concern; older
version limitations below still apply. Validate actual-size printing physically
before release. No deployment is part of this preparation.

# Current hosting and rollback

The hosted service is **https://stemtape.cc/** on **GitHub Pages behind Cloudflare**.
Use the existing manual Pages workflow and its validation gates for future
separately authorized deployments; see the [migration/operations record](docs/GITHUB-PAGES.md),
including the focused configured-destination guard correction.
The version-specific notes below retain their historical release context;
Docker image/configuration steps apply to optional self-hosted installations.

The user confirmed on **2026-10-17** that the former production VPS is **turned
off**. It is not immediately available for rollback. A separately authorized
rollback requires starting it and verifying its application/version, TLS and
configuration before switching traffic back. Turning it off does not mean it or
its disks, snapshots or backups were deleted or fully decommissioned; those
deletions remain unconfirmed. Keep source, configuration, certificate state and
image/Pages-artifact backups.
Before serving an older application at the same origin, export current complete
JSON, close old tabs and verify compatibility in an isolated profile. Sharing
schema v1 does not ensure optional fields survive an older version's next save.
Review the version-specific data-loss limitations below. Preserve current browser
state and backups before any explicit restore; do not clear localStorage as part
of a hosting rollback. No rollback or infrastructure action is authorized here.

# Upgrade to 0.6.1 (review candidate)

This is a presentation-only patch from v0.6.0. Existing state/schema, CSV/JSON, column identities, save timestamps/recovery and physical sheet/print generation are unchanged. Export a complete JSON backup and keep the tested v0.6.0 image before any separately authorized deployment. Preserve private proxy configuration, certificates and the browser origin/profile. No automatic migration or data reset is required.

Sheet dimensions and font controls now live inside Layout & print settings, with the existing controls grouped under five headings. Both import actions retain their names and behavior. Footer text stays visible but disabled when off; its stored content is unchanged.

Rollback to the tested v0.6.0 image on the same browser origin does not introduce new metadata loss: this patch adds no data fields. Older v0.5.0 limitations described below still apply. Verify import cards/keyboard order, grouped settings and retained footer in both themes, narrow widths and actual 200% browser zoom before release; v0.6.0 live confirmation does not validate the new presentation. No production rebuild or deployment is part of preparation.

# Upgrade to 0.6.0 (review candidate)

Use a verified bundle/base for this private repository; do not substitute a stale checkout. Export complete JSON, close other tabs, retain the previous tested image and private configuration before any separately authorized deployment. Use `vim` for later operator edits. This preparation changes no production settings.

Schema/key stay v1. Column-array order and existing visibility flags remain authoritative. Optional event fields `cueColumnId` and `noteColumnId` identify existing non-primary columns; Note must be text and distinct from the cue-icon column. Invalid references are rejected, leaving imports/storage originals protected. Old plans acquire no metadata on load. First movement or Note creation adds identity metadata within the existing 2,000,000-byte UTF-8 budget; an over-budget action rolls back, and failed writes remain visibly unsaved. Both modes and presets remain included.

Show note column is off by default for existing and new templates, including Custom. First enable creates a distinct text column with width share 25 and empty cells in both modes; it never reuses a similarly named existing column. Other widths, fonts and sheet dimensions are unchanged. Subsequent toggles use visibility, preserving name, text, order and width. Its type/removal/visibility controls in Column details are protected to avoid conflicting with the toggle; rename, width, alignment and emphasis remain editable. Other custom columns retain their controls. The icon-host column can be explicitly removed only when another non-Note data column can replace it.

CSV now omits hidden data columns; mandatory position/icon fields remain. Editor hidden data columns are also hidden, while primary position and icon editing stay available. JSON retains everything. Existing three-field CSV metadata imports still work. A fourth cue/note role field is emitted for identified columns, including renamed notes; duplicates, unknown roles and invalid role/type combinations are rejected. This preserves visible data/icon alignment and prevents repeated toggles from duplicating an explicitly imported Note. CSV exports containing these roles require v0.6.0; v0.5.0 rejects them. If no visible non-Note data remains, import adds an empty Fuel column to meet the existing two-column model; omitted hidden content is recoverable only from JSON. CSV still follows existing formula/precision/type limitations.

Rollback: restore the previous tested image without changing browser origin/profile or private proxy/certificate data. **Keep a v0.6.0 JSON backup first.** v0.5.0 can read column order, values, visibility and footer, but its validated save/re-export drops cue/note identity metadata. Its print renderer then attaches icons to the second data column, which may now be Note. Reopening such modified data in v0.6.0 cannot safely infer the optional Note by label; restore the retained v0.6.0 JSON rather than enabling another Note. Do not edit the same storage from older tabs. No reset or destructive automatic migration is required.

Validate the [manual checklist](docs/REVIEW-v0.6.0.md), including narrow/wide sheets, rotations, actual-size PDF and physical printing at 100% with the 50 mm calibration line. Prior physical-print evidence is not verification of this candidate.

# Upgrade to 0.5.0 (review candidate)

Export a complete JSON backup, close other StemTape tabs and retain the previous tested app image and private proxy configuration. This preparation does not authorize deployment. Use `vim` for any later operator edits; keep private configuration and certificate volumes in place. Rebuild from the reviewed source with a pinned base image only after the outstanding validation gates pass.

Schema/key remain v1. Footer settings are optional layout fields `footerEnabled` and `footerText`; absent fields mean off/empty. Loading old data does not add these fields or consume extra bytes. Footer metadata, both mode lists, presets and preferences share the existing 2,000,000-byte UTF-8 budget. Rejected edits and failed storage writes preserve saved data and recovery originals. The footer is one centered line at the plan font, maximum 80 UTF-16 units; actual overflow blocks printing. JSON backups and duplication preserve it, while cue CSV intentionally carries only cues. Icon keys stay unchanged; existing bar/bottle/gel/cobbles cues display the replacements automatically.

Rollback: restore the previous tested image and compatible public proxy configuration, preserving browser origin/profile and certificate volumes. v0.4.1 reads the plan/cues but ignores the new optional footer fields; its next save or re-export drops them. Keep a v0.5.0 JSON backup before rollback so footer settings can be restored later. Do not let an older tab overwrite newer state. No migration or reset is required. Recheck actual-size output when changing print setup; no new physical-print verification is claimed here.

After a separately authorized v0.5.0 deployment and successful verification on stemtape.cc, revisit the [approved column follow-ups](docs/ROADMAP.md). Their implementation belongs to a subsequent stage, not this release.

# Upgrade to 0.4.1 (review candidate)

Export a complete JSON backup, close other StemTape tabs and retain the previous tested image digest and private configuration before an operator-authorized upgrade. No deployment is part of this preparation. Rebuild the static image to include `dist/.well-known/security.txt`; preserve browser origin/profile and existing volumes/config. Do not copy examples over working private configuration. Use `vim` for operator edits.

Schema/key remain v1. Optional savedAt, the 2,000,000-byte budget, session-only time fallback and original recovery protection are unchanged. Existing Eat / drink (or customized) labels stay intact; only newly created nutrition templates use Fuel. There is no reliable default-label provenance in older records, so no migration guesses user intent. To rename an existing plan, edit its column label explicitly.

Distance preferences are retained across Time mode; additional distance columns continue to use that preference. Switch to Distance to change it, then back to Time. Physical mm/in settings remain available. Custom-preset plans themselves still use distance mode; customized nutrition plans and time CSV imports may contain additional distance columns.

Self-hosters must customize security.txt Contact, Canonical and Expires and maintain the reporting channel. The bundled contact is for stemtape.cc. Public endpoint/headers and existing Cloudflare compression should be checked after an authorized deployment. Remaining edge cipher/key-exchange findings are accepted limitations, not fixed by this patch.

Rollback: restore the previous tested application image and its compatible public proxy configuration, retaining certificate volumes and browser data. v0.4.0 reads v0.4.1 v1 data; it may show the older status UI but keeps Fuel/custom labels. Older versions may drop optional savedAt on their next write. Restore JSON only if needed and after exporting the current state; unreadable original recovery files may require offline repair. No data migration or storage reset is required. Removing the security.txt endpoint on rollback also removes the published discovery channel; check it explicitly.

# Upgrade to 0.4.0 (review candidate)

Keep a complete JSON backup and the prior tested image. This review does not authorize deployment. Source remains at `/opt/docker/stemtape`; preserve private configuration and certificate data under `/opt/docker/stemtape-config`. Use `vim` for any later operator edits; do not copy public examples over private files.

- Review the [security/deployment runbook](docs/SECURITY-DEPLOYMENT.md) independently first. Cloudflare edge TLS settings and CAA are manual operator changes, separate from Caddy. The VPS example adds NET_BIND_SERVICE only to proxy; verify against the exact live image digest before adopting it. The application retains cap_drop ALL with no added capability.
- Review [save status](docs/SAVE-STATUS.md) second. Schema version and storage key remain v1. Optional `savedAt` shares the validated byte budget and atomic state write. Legacy timestamps remain unknown; older versions ignore/drop this optional field without losing plans. Exact-limit plans omit timestamp metadata if necessary and explicitly show session-only time. No startup rewrite occurs.
- A stale tab must export its in-memory plan before reloading. Close old-version tabs before upgrading: old code cannot enforce the new stale-tab guard. Recovery originals stay protected until a successful explicit replacement. Complete backups remain the rollback path; unreadable originals may need offline repair.
- Run the documented checks for this candidate and review native-browser/mobile/accessibility behavior. Recheck actual-size printing if the printing environment changes. Existing v0.3.0 CI/manual records do not establish v0.4.0 release readiness.

# Upgrade 0.1.x / 0.2.x → 0.3.0

1. Export a complete JSON backup from the running app. Keep the same browser profile and hostname to retain local plans.
2. Extract the new ZIP into a fresh directory. Keep your old directory/image for rollback.
3. Copy your existing private `docker-compose.yaml` and `.env` into the new directory. Do **not** overwrite them with the public examples. Preserve any private hosting/runtime files.
4. If your existing Compose uses an older `image: stemtape:…`, change it to `image: ${STEMTAPE_IMAGE:-stemtape:0.3.0}` and set `STEMTAPE_IMAGE=stemtape:0.3.0` in `.env`. Merely changing `.env` does not change a hardcoded image label.
5. Keep your working Traefik domain, network, certificate resolver and pinned Nginx reference. No new environment variables are needed for the UI changes.
6. From the new directory, validate and rebuild using your private configuration:

```sh
docker compose -f docker-compose.yaml config --quiet
docker compose -f docker-compose.yaml up -d --build
```

7. Reload the browser (hard-refresh if old assets remain cached). Confirm v0.3.0, existing events, drag ordering, new icon selection and a test print.

The storage key `stemtape.v1` and schema version 1 are unchanged. 0.1 and 0.2 backups remain valid in 0.3. Backups containing new icon keys will not import into 0.1; keep the pre-upgrade JSON if rollback is needed. Print sizing and SVG layout code are unchanged.

## Config examples changed

The new `docker-compose.example.yaml` is a single local-test configuration with optional **commented** Traefik sections. It replaces the old `compose.example.yaml` plus local/Traefik overlays. You do not need to adopt it if your private Compose already works.

The standalone Caddy/VPS file is now `deploy/docker-compose.vps.example.yaml`; it is independent, not an overlay. Caddy settings are in `deploy/.env.vps.example`. The default `.env.example` contains no Caddy setting.

## Review fixes: byte policy and CSV compatibility

Schema version and `stemtape.v1` stay unchanged; no migration rewrites existing data. Valid backups within 2,000,000 UTF-8 bytes still restore. Oversized or unreadable browser storage opens recovery mode, preserving the exact original and offering its export before explicit replacement. Recovery originals may require offline repair or splitting before import; never discard them. New complete backups use the same compact encoding and byte budget as saved state. Browser quota failures still leave accepted in-memory data exportable.

New CSV custom-distance headers use explicit metadata to preserve labels and units, including 32-character labels and literal bracketed units. Older versions do not understand these headers; use JSON for full fidelity. Old unmarked headers such as `Water [km]` continue to import as literal text rather than guessing whether the suffix was generated.
