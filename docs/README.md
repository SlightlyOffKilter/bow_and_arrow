# Bow & Arrow — PWA

The 22-level original pixel-art archery game, packaged for GitHub Pages, with iPad multitouch controls, desktop mouse controls, English/Romanian localization, Easy Mode, local player profiles, JSON import/export and offline play.

## Publish on GitHub Pages

1. Keep this PWA inside the repository's `docs/` folder, and the standalone desktop HTML in the repository root.
2. Commit and push all game files to `main`.
3. Open repository **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/docs`, and save.
4. Once deployment finishes, open `https://slightlyoffkilter.github.io/bow_and_arrow/`. Enable HTTPS enforcement if the setting is available.

The game has no build toolchain, server-side code, remote fonts, analytics or remote assets. GitHub Pages is public: **do not commit players.json** or other personal files. The included game does not upload profiles or scores to a server.

## Install on an iPad

1. Open the deployed HTTPS address in Safari.
2. On the profile screen, wait for **Ready to play offline**.
3. Tap **Share → Add to Home Screen**. Enable **Open as Web App** if the option is available and tap Add.
4. Launch the icon in landscape orientation. On the first launch, keep the internet connected until **Ready to play offline** appears within the installed app itself.
5. Try airplane mode and reopen the app to verify that the offline cache is present.

The iPad may keep website and installed-app storage separate. Import the profile JSON into the installed app if needed. Browser/app data can be cleared or evicted, so export profiles periodically using the in-game save tools.

## Controls

- Tablet: slide vertically on the range with one finger. Tap Nock with the other, then press and release the same button to shoot. Hold while drawing in ballistic mode.
- Desktop: move the mouse vertically, right-click to nock, and press/release the left mouse button to shoot.
- The Settings menu pauses gameplay on touch devices; developer tools remain available there.

## Updates

Whenever you edit the HTML, manifest, icon or service worker, run:

```sh
python refresh-version.py
```

Then commit **all modified files**, including `sw.js`. This calculates a content-based cache version, ensuring that the browser detects the new release. Alternatively change the `BUILD` string in `sw.js` manually to a new unique value for each release.

The installed app checks for updates on launch, periodically while visible and when coming back online. A new complete cached version waits for activation. An **Update now** button appears at the profiles screen or after a round, never forcing a reload mid-level. Click it when ready. Campaign data is stored at level checkpoints and the update does not clear local profiles. If you have the app open in multiple tabs, close unused tabs; explicit activation can update the service worker for all tabs, but only the tab requesting the update automatically reloads.

## Local development

From this directory:

```sh
python -m http.server 8000
```

On the same computer, open `http://localhost:8000/`. Most browsers allow service workers on localhost. An iPad visiting a PC's ordinary HTTP LAN address can play the page, but offline installation requires trusted HTTPS. Opening the extracted HTML directly is not equivalent to PWA installation.

## Backup and troubleshooting

- On iPad, use the app's Players / saves screen to export or import the JSON file.
- If the update button doesn't appear immediately after deployment, close and reopen the installed app while online. It checks regularly, but may need time to download/cache the new release.
- If offline play fails, reopen with an internet connection and verify the offline-ready indication.
- Clearing website data can erase profiles and caches. Export first.
