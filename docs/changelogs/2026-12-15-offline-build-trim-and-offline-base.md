# Offline build pipeline, 5-way parallel CI, help trimming, and OfflineBase refactor

## Context

`ranuts/document` relied on a third-party compiled `web-apps 9.3.0.133` bundle under `public/web-apps/`. That bundle embedded three duplicated offline controllers with a hardcoded Chinese `errorBadImageUrl` string (forcing a 105-line runtime workaround in `ranuts/document/lib/onlyoffice/guards/bad-image-url.ts`), and upgrading or patching UI behavior required touching minified bundles.

## Thinking and evaluation

| Option | Decision | Reason |
| --- | --- | --- |
| Rewrite `web-apps` Backbone UI to React in-place | Rejected | ~470K LOC across 478 Backbone/Common.UI files; in-place rewrite breaks upstream version rebasing and risks visual/theme regressions. |
| Thin fork `ranuts/web-apps` from `v9.3.0.133` + L1 build optimization + Phase 2B controller cleanup | Chosen | Keeps existing visual theme untouched, cuts bundle size by 90.9%, speeds up CI 2.6×, and removes the hardcoded Chinese error override at its source. |

## Approach

- Created maintenance branch `ranuts-v9.3.0.133` from tag `v9.3.0.133` and set it as default branch.
- Extracted the three editor offline controllers and refactored shared logic into `apps/common/main/lib/controller/OfflineBase.js`, keeping `apps/{documenteditor,spreadsheeteditor,presentationeditor}/main/app/controller/Offline.js` minimal with only their blank-document base64 templates and editor-specific options.
- Removed the hardcoded Chinese `errorBadImageUrl` override so ONLYOFFICE's native 45-language locale strings remain intact.
- Applied the Safari CSP fix in `apps/api/documents/api.js` (`iframe.onmousewheel = function () {}` instead of inline `setAttribute("onmousewheel", "")`).
- Added `.github/workflows/build-offline.yml` with 5-way parallel `build-component` matrix jobs (`common`, `documenteditor`, `spreadsheeteditor`, `presentationeditor`, `pdfeditor`), trimming `deploy/web-apps/apps/*/main/resources/help`, running contract assertions (`window.isOffline`, `stackDisableActions`, no inline `onmousewheel`, no hardcoded Chinese `errorBadImageUrl`), and publishing Releases on `ranuts-v*` tags.
- Disabled inherited upstream workflows (`Build and upload helps`, `CodeQL`, `ReBuild macros tips`).

## Problems and fixes

- **Inherited upstream workflow failures**: `Build and upload helps` triggered on push/tag and failed immediately due to missing upstream internal secrets. Disabled all three upstream workflows via `gh workflow disable`.
- **427 MB initial tarball**: Full multilingual `resources/help` directories accounted for 478.6 MB uncompressed (`spreadsheeteditor` alone was 346.5 MB). Trimming `deploy/web-apps/apps/*/main/resources/help` cut `web-apps-offline.tar.gz` from 427 MB to 39 MB (-90.9%).
- **macOS case-insensitive filename**: Root doc file is `Readme.md` (not `README.md`), which caused an initial `git add README.md` no-op; corrected and committed `Readme.md`.

## Verification

- Initial serial run `49452208038`: passed in 4m55s (`web-apps-offline.tar.gz` = 427 MB).
- Parallel + help-trimmed run `49455706479`: passed in 1m54s (`web-apps-offline.tar.gz` = 39 MB, -90.9%).
- `OfflineBase` refactor run `49456574022`: passed in 2m12s, including the new contract check forbidding the hardcoded Chinese `errorBadImageUrl` literal.
- Published GitHub Releases `ranuts-v9.3.0.133-1` and `ranuts-v9.3.0.133-2`.
- Not verified yet: end-to-end drop-in replacement inside `ranuts/document` Playwright suite (deferred until whitelist-protected sync script is built).

## Leftovers

- Evaluate moving additional brittle runtime guards (`hint-fallback.ts`, `assistant-focus.ts`) into `ranuts/web-apps` source while preserving existing styles and themes.
- Tag `ranuts-v9.3.0.133-3` once `OfflineBase` + any next Phase 2B cleanups are ready to consume in `ranuts/document`.
