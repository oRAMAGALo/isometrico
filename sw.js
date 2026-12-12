/* Isométrico Ramagal v2 - funciona sin cobertura */
var C="ramagal-iso-v2-7";
var F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","firebase-app-compat.js","firebase-auth-compat.js","firebase-firestore-compat.js","firebase-config.js","three.min.js","img/antivib.jpg","img/brida.jpg","img/contador.jpg","img/deposito.jpg","img/enfriadora.jpg","img/filtroY.jpg","img/llave.jpg","img/manometro.jpg","img/mariposa.jpg","img/presion.jpg","img/purgador.jpg","img/retencion.jpg","img/vaso.jpg"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F);}));self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
function conTiempo(p,ms){return new Promise(function(ok,ko){var t=setTimeout(function(){ko("lento");},ms);p.then(function(r){clearTimeout(t);ok(r);},function(x){clearTimeout(t);ko(x);});});}
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  var pagina=r.mode==="navigate"||/index\.html$|\/$/.test(new URL(r.url).pathname);
  if(pagina){
    /* con cobertura: version nueva; sin cobertura o muy lenta (3 s): la guardada */
    e.respondWith(conTiempo(fetch(r),3000).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put("index.html",cp);});return res;})
      .catch(function(){return caches.match("index.html").then(function(m){return m||caches.match("./");});}));
    return;
  }
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r);}));
});
