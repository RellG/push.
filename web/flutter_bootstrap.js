{{flutter_js}}
{{flutter_build_config}}

// Use the renderer the build puts in /canvaskit/ instead of Google's CDN (the
// default), so a blocked or dropped gstatic request can't leave the app black.
_flutter.loader.load({
  serviceWorkerSettings: {
    serviceWorkerVersion: {{flutter_service_worker_version}}
  },
  config: { canvasKitBaseUrl: 'canvaskit/' }
}).then(function () {
  // If it still can't download, say so. The original rejection is left unhandled
  // on purpose: it reaches TK Core, because this visitor could not use the app.
  if (!window.flutterCanvasKitLoaded) return;
  window.flutterCanvasKitLoaded.catch(function () {
    var box = document.createElement('div');
    box.setAttribute('role', 'alert');
    box.style.cssText = 'position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;' +
      'justify-content:center;gap:16px;padding:24px;color:#fff;text-align:center;font:16px/1.5 system-ui,sans-serif';
    var text = document.createElement('p');
    text.textContent = 'Push. couldn’t load. Check your connection and try again.';
    var button = document.createElement('button');
    button.textContent = 'Try again';
    button.style.cssText = 'font:inherit;min-height:44px;padding:0 20px;border:0;border-radius:22px;background:#fff;color:#000';
    button.onclick = function () { location.reload(); };
    box.append(text, button);
    document.body.append(box);
  });
});
