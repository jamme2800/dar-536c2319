/* service worker: shows a plain "new message" notification, no message text */
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("push", function(e){
  var d = {};
  try{ d = e.data ? e.data.json() : {}; }catch(x){}
  e.waitUntil(self.registration.showNotification(d.title || "رسالة جديدة", {
    body: d.body || "",
    icon: "icon-192.png",
    badge: "icon-192.png",
    tag: "msg",
    renotify: true,
    dir: "rtl",
    lang: "ar"
  }));
});
self.addEventListener("notificationclick", function(e){
  e.notification.close();
  var url = self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:"window", includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){ if(list[i].url.indexOf(url)===0 && "focus" in list[i]) return list[i].focus(); }
    return self.clients.openWindow(url);
  }));
});
