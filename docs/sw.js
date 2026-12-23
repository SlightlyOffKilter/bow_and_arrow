/* Bow & Arrow offline app. Run python refresh-version.py before publishing edits. */
"use strict";
const BUILD = "1989aec260a1295b";
const BASE = new URL("./", self.registration.scope);
const PREFIX = "bow-and-arrow:" + BASE.href + ":";
const CACHE = PREFIX + BUILD;
const INDEX = new URL("index.html", BASE).href;
const ASSETS = ["index.html","manifest.json","icon-192.png","icon-512.png","apple-touch-icon.png"].map(path => new URL(path, BASE).href);
const ASSET_SET = new Set(ASSETS);

self.addEventListener("install", event => {
  // A complete replacement snapshot must be available before this worker can activate.
  // Never skipWaiting automatically: players may be in the middle of a level.
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS.map(url => new Request(url, {cache:"reload"})));
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", event => {
  if (event.data?.type === "ACTIVATE_UPDATE") event.waitUntil(self.skipWaiting());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== BASE.origin) return;
  // Only serve the game's own start URL and assets; don't intercept other GitHub Pages projects.
  const navigation = request.mode === "navigate" &&
    (url.pathname === BASE.pathname || url.pathname === new URL(INDEX).pathname);
  if (!navigation && !ASSET_SET.has(url.href)) return;
  const key = navigation ? INDEX : url.href;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(key);
    if (cached) return cached;
    // Recovery if the browser has removed an individual cache entry.
    const response = await fetch(key, {cache:"reload"});
    if (response.ok) await cache.put(key,response.clone());
    return response;
  })());
});
