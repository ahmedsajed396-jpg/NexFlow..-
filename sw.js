'use strict';
const PREFIX = 'nexflow-' + self.registration.scope + '-';
const CACHE = PREFIX + 'v2';
const ROOT = self.registration.scope;
const SHELL = ['./', './index.html', './style.css?v=2', './app.js?v=2', './manifest.webmanifest?v=2', './nexflow-logo.png', './nexflow-192.png', './nexflow-512.png', './nexflow-maskable-192.png', './nexflow-maskable-512.png'].map(path => new URL(path, ROOT).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(ROOT)) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => (await caches.match(new URL('./index.html', ROOT).href)) || Response.error()));
    return;
  }
  if (SHELL.includes(request.url)) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(request)) || fetch(request)));
  }
});
