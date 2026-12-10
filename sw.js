self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data.json(); } catch (x) {}
  const m = Object.assign({}, d.notification || {}, d.data || {});
  const title = m.title || "Nanhe Safar", body = m.body || "";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => {
    if (cs.some((c) => c.visibilityState === "visible")) return; // app khula hai: app khud alert dikhata hai
    return self.registration.showNotification(title, { body, tag: "ns-" + Date.now(), renotify: true, requireInteraction: true, vibrate: [300, 150, 300, 150, 300], silent: false, icon: "icon-192.png", badge: "icon-192.png" });
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => cs.length ? cs[0].focus() : self.clients.openWindow("./")));
});
