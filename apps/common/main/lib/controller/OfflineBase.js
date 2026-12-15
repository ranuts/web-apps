define([], function () {
    'use strict';

    /**
     * Patch a Main controller's loadDocument to run against the in-browser
     * offline x2t pipeline without overwriting localized error messages.
     *
     * @param {Function} MainController - DE/SSE/PE Controllers.Main constructor
     * @param {string} emptyBinary - Fallback blank document binary payload
     * @param {Object} [options]
     * @param {Object} [options.licenseExtra] - Extra fields merged into onLicense payload
     * @param {Function} [options.shouldSkip] - Predicate(controller) -> boolean to skip offline hijack
     */
    return function installOfflineController(MainController, emptyBinary, options) {
        var opts = options || {};
        var origLoadDocument = MainController.prototype.loadDocument;

        MainController.prototype.loadDocument = async function (cfg) {
            origLoadDocument.call(this, cfg);
            if (!window.isOffline) return;
            if (opts.shouldSkip && opts.shouldSkip(this)) return;

            if (this.editorConfig && this.editorConfig.imageProxy) {
                window.offlineImageProxy = this.editorConfig.imageProxy;
            }

            var licensePayload = Object.assign({ type: 'license', license: {} }, opts.licenseExtra || {});
            this.api.onLicense(licensePayload);
            this.api.onAuth({ type: 'auth', result: 1, licenseType: 3 });

            var docData = cfg && cfg.doc && cfg.doc.url
                ? await AscCommon.x2t.convertToBin(cfg.doc.url, cfg.doc.title, cfg.doc.fileType)
                : { binary: emptyBinary };

            this.api.loadDocumentData(docData);
        };

        return true;
    };
});
