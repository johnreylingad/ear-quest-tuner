// Network first, cache as backup so the app still opens offline (for example in the car).
// Car tracks (/tracks/) play from the offline cache when saved, with range support for iPhone audio.
const C='eq-v2';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function trackResp(r){
 const hit=await caches.match(r.url.split('#')[0],{ignoreSearch:true});
 if(!hit)return fetch(r);
 const range=r.headers.get('range');if(!range)return hit;
 const buf=await hit.arrayBuffer(),size=buf.byteLength,m=/bytes=(\d*)-(\d*)/.exec(range)||[];
 let a=m[1]?+m[1]:0,b=m[2]?+m[2]:size-1;if(!m[1]&&m[2]){a=size-+m[2];b=size-1}b=Math.min(b,size-1);
 return new Response(buf.slice(a,b+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':`bytes ${a}-${b}/${size}`,'Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}})}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.url.includes('/tracks/')){e.respondWith(trackResp(r));return}
 e.respondWith(fetch(r).then(res=>{if(res.ok&&res.status===200&&(new URL(r.url).origin===location.origin||r.url.includes('fonts.g'))){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r)))});
