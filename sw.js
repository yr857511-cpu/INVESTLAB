/* INVEST LAB 알림 전용. 화면이나 자료는 저장하지 않는다(늘 최신 사이트가 열리게). */
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("push", function(e){
  var m = {}; try{ m = e.data ? e.data.json() : {}; }catch(x){}
  e.waitUntil(self.registration.showNotification(m.title || "INVEST LAB", { body:m.body || "새 리포트가 올라왔어요.", icon:"icon-192.png", badge:"icon-192.png", tag:m.d ? "report-"+m.d : m.go ? "news-"+m.go : "test", data:{ d:m.d || "", go:m.go || "" } }));
});
self.addEventListener("notificationclick", function(e){
  e.notification.close(); var x = e.notification.data || {}, d = x.d || "", go = x.go || "", url = new URL("./"+(d ? "#report="+encodeURIComponent(d) : go ? "#go="+encodeURIComponent(go) : ""), self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type:"window", includeUncontrolled:true }).then(function(L){
    var c = L.filter(function(x){ return x.url.indexOf(self.registration.scope)===0; })[0];
    if(c){ if(d || go) c.postMessage({ report:d, go:go }); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
