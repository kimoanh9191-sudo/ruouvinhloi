/* Chỉ dùng cho trang quản trị: Chrome trên Android bắt buộc hiện thông báo qua service worker.
   Không lưu đệm, không can thiệp tải trang. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(L => {
    const w = L.find(c => new URL(c.url).pathname.includes("/admin"));
    return w ? w.focus() : self.clients.openWindow("admin.html");
  }));
});
