// Guarda o app no aparelho para abrir sem internet. Com internet, busca sempre a versão nova.
const NOME='maxbody-2',ARQ=['./','index.html','estilo.css','fig.js','exercicios.js','programas.js','app.js','instalar.js','icon.svg','manifest.webmanifest','icones/icone-180.png','icones/icone-192.png','fontes/barlow-latin-400-normal.woff2','fontes/barlow-latin-500-normal.woff2','fontes/barlow-latin-600-normal.woff2','fontes/barlow-latin-700-normal.woff2','fontes/barlow-condensed-latin-700-normal.woff2','fontes/barlow-condensed-latin-800-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NOME).then(c=>c.addAll(ARQ.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('maxbody-')&&n!==NOME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(NOME),g=await c.match(r,{ignoreSearch:true});
  const rede=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(r,x.clone());return x});
  if(!g)return rede;e.waitUntil(rede.catch(()=>{}));
  return Promise.race([rede.then(x=>x.ok?x:g).catch(()=>g),new Promise(ok=>setTimeout(()=>ok(g),2500))])})())});
