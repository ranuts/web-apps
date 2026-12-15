[![License](https://img.shields.io/badge/License-GNU%20AGPL%20V3-green.svg?style=flat)](https://www.gnu.org/licenses/agpl-3.0.en.html)

## ranuts/web-apps Offline Build & Maintenance

This fork maintains the offline `web-apps` build used by [ranuts/document](https://github.com/ranuts/document), based on upstream `ONLYOFFICE/web-apps` tag `v9.3.0.133` (matching `ranuts/sdkjs` `v9.3.0.133`).

### Branching & Patching Convention
- Maintenance branch: `ranuts-v9.3.0.133` (keep diffs minimal and atomic for clean future upstream rebases).
- Offline controllers live in `apps/{documenteditor,spreadsheeteditor,presentationeditor}/main/app/controller/Offline.js` and are loaded from each editor's `main/app.js`.
- `apps/api/documents/api.js` replaces the inline `onmousewheel` attribute with a function handler to preserve strict CSP.

### Local Build
Requires Node.js 20+:

```bash
cd build
npm ci
PRODUCT_VERSION=9.3.0.133 BUILD_NUMBER=1 npx grunt \
  deploy-common-component \
  deploy-documenteditor-component \
  deploy-spreadsheeteditor-component \
  deploy-presentationeditor-component \
  deploy-pdfeditor-component
```

Outputs are generated under `deploy/web-apps/`.

### CI & Release Workflow
Workflow: `.github/workflows/build-offline.yml`
- **Push to `ranuts-*` branch** or **Manual `workflow_dispatch`**: builds `common`, `documenteditor`, `spreadsheeteditor`, `presentationeditor`, and `pdfeditor` **in parallel**, trims unused multilingual `resources/help` bundles (~93% size reduction), verifies offline/contract markers, and uploads `web-apps-offline.tar.gz` + `SHA256SUMS.txt` as a GitHub Actions artifact.
- **Push tag `ranuts-v*`** (e.g. `git tag ranuts-v9.3.0.133-2 && git push origin ranuts-v9.3.0.133-2`): automatically publishes a GitHub Release with `web-apps-offline.tar.gz` and `SHA256SUMS.txt`.

### Process Changelogs
Record every code or CI change in [`docs/changelogs/`](docs/changelogs/README.md) (`YYYY-MM-DD-<short-english-slug>.md`) and register it in `docs/changelogs/README.md` following the same 6-section convention as `ranuts/document`.

---

## web-apps

The frontend for [ONLYOFFICE Document Server][2] and [ONLYOFFICE Desktop Editors](https://github.com/ONLYOFFICE/DesktopEditors). Builds the program interface and allows the user create, edit, save and export text documents, spreadsheets, and presentations.

## Previous versions

Until 2019-10-23 the repository was called web-apps-pro.

## Project information

Official website: [https://www.onlyoffice.com/](https://www.onlyoffice.com "https://www.onlyoffice.com")

Code repository: [https://github.com/ONLYOFFICE/web-apps](https://github.com/ONLYOFFICE/web-apps "https://github.com/ONLYOFFICE/web-apps")

## User feedback and support

If you have any problems with or questions about [ONLYOFFICE Document Server][2], please visit our official forum: [forum.onlyoffice.com][1] or you can ask and answer ONLYOFFICE development questions on [Stack Overflow][3].

  [1]: https://forum.onlyoffice.com
  [2]: https://github.com/ONLYOFFICE/DocumentServer
  [3]: http://stackoverflow.com/questions/tagged/onlyoffice

## License

web-apps is released under an GNU AGPL v3.0 license. See the LICENSE file for more information.
