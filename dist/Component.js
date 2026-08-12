sap.ui.define(['sap/ui/core/UIComponent'], function (UIComponent) {
    'use strict';
    return UIComponent.extend('com.tecnics.accessshield.Component', {
        metadata: { manifest: 'json' },
        init: function () {
            UIComponent.prototype.init.apply(this, arguments);
        },
        createContent: function () {
            var oHTML = new sap.ui.core.HTML({
                content: '<div id="react-root" style="width:100%;height:100%;position:absolute;top:0;left:0;right:0;bottom:0;background:#ffffff;overflow-x:hidden;"></div>',
                afterRendering: function () {
                    this._mountReactApp();
                }.bind(this)
            });
            return oHTML;
        },
        _mountReactApp: function () {
            var sManifestUrl = sap.ui.require.toUrl(
                'com/tecnics/accessshield/react-app/asset-manifest.json'
            );
            fetch(sManifestUrl)
                .then(function (res) { return res.json(); })
                .then(function (manifest) {
                    var sJsUrl = manifest.files['main.js'];
                    var sCssUrl = manifest.files['main.css'];
                    if (sCssUrl) {
                        var link = document.createElement('link');
                        link.rel = 'stylesheet';
                        link.href = sap.ui.require.toUrl(
                            'com/tecnics/accessshield/react-app' + sCssUrl.replace('./', '/')
                        );
                        document.head.appendChild(link);
                    }
                    var script = document.createElement('script');
                    script.src = sap.ui.require.toUrl(
                        'com/tecnics/accessshield/react-app' + sJsUrl.replace('./', '/')
                    );
                    document.head.appendChild(script);
                })
                .catch(function (err) {
                    console.error('Failed to load React app:', err);
                });
        }
    });
});