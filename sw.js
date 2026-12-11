// Service worker di EasyDraw: ogni apertura della pagina viene scaricata
// dalla rete (senza cache del browser), così il link generico è sempre aggiornato.

self.addEventListener("install", function () {
    self.skipWaiting();
});

self.addEventListener("activate", function (event) {
    event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function (event) {
    var url = new URL(event.request.url);
    if (event.request.mode === "navigate" && url.origin === self.location.origin) {
        event.respondWith(
            fetch(event.request.url, { cache: "no-store" })
        );
    }
});
