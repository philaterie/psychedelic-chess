const CACHE = 'pchess-6563ff246ab2';
const FILES = ["./","icon.svg","index.html","manifest.webmanifest","privacy.html","assets/browserAll-h8enAU3A.js","assets/CanvasPool-EUKr91oE.js","assets/CanvasRenderer-1_vMIfCQ.js","assets/canvasUtils-CwMpLATt.js","assets/getTexelRangeRects-DLSgqRwu.js","assets/index-CgTEfTxd.js","assets/index-DR3N_lg1.css","assets/init-C23wwsJl.js","assets/puzzles-DhodDiox.js","assets/RenderTargetSystem-BMreg1AA.js","assets/WebGLRenderer-DdWj2Uai.js","assets/WebGPURenderer-4SpGCOt9.js","assets/webworkerAll-B2_z7-ey.js","assets/worker-CDBkiDcD.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys()
  .then((keys) => Promise.all(keys.filter((k) => k.startsWith('pchess-') && k !== CACHE).map((k) => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => { if (e.request.method === 'GET') e.respondWith(respond(e.request)); });
async function respond(req) {
  // ignoreVary: the page's crossorigin script and style requests carry an Origin header that a stored "Vary: Origin" would refuse
  const hit = await caches.match(req, { ignoreSearch: true, ignoreVary: true });
  if (hit) return hit;
  try { return await fetch(req); } catch (err) {
    const page = req.mode === 'navigate' && (await caches.match('./'));
    if (page) return page;
    throw err;
  }
}
