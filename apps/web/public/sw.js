// Wassago deliberately does not cache pages, API responses, or payment flows.
// Registering this worker makes the app installable while keeping live prices,
// authentication, and orders fresh on every visit.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
