# gateway-program-phone-app
Thresholds: a guided binaural beat meditation course for the phone, in twelve sessions across four stages, plus unguided practice.

The whole app is `index.html`, a single self-contained page with generated audio and its own scripts. It is hosted as a Claude artifact, where it uses Claude's text-to-speech for spoken guidance and account storage for progress and the journal. Opened anywhere else it falls back to the browser's built-in voice, or a bell with on-screen text, and saves on the device.

It is an independent course, not affiliated with the Monroe Institute, and uses none of its recordings or wording.

## Install it on a phone

The app is an installable web app (PWA). It needs to be served over HTTPS, and GitHub Pages does that for free:

1. In this repository, open Settings, then Pages.
2. Under "Build and deployment", choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
3. After a minute or two the app is at https://gchhim.github.io/gateway-program-phone-app/

Then, on the phone:

- iPhone or iPad: open that address in Safari, tap Share, then Add to Home Screen.
- Android: open it in Chrome, tap the menu, then Install app.

Installed, it opens full screen from its own icon and works offline. `manifest.webmanifest` and `icons/` describe the app to the phone, and `sw.js` keeps a copy for offline use.
