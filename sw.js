/* Eski PWA versiyasidan qolgan service worker'ni o'chiradi.
   Avval saytga kirgan brauzerlar shu faylni yangilab oladi,
   keshni tozalaydi va o'zini ro'yxatdan chiqaradi. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll())
      .then((clients) => clients.forEach((c) => c.navigate(c.url)))
  );
});
