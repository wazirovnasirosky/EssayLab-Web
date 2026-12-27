const catalog={"build":"406c45436bd0","items":[{"path":"assets/Files-D-7eGY-6.js","size":29226,"hash":"a7593afb5e4f23a6d1634056acb85776f9f86810ad84a3702d1909c879787eb8"},{"path":"assets/Forward-jDJd-Wgg.js","size":11379,"hash":"a57f4286f1f2d82f5c4a4792ad14beaf8f693dd767c0df31aeb7fcc4ebedb320"},{"path":"assets/Reverse-DTv2_4GQ.js","size":27660,"hash":"ba616ad8c7c70fef1253c549f4e1095e3c24442d9c6ded49d0e34313f13f66eb"},{"path":"assets/Writer-0920UdmY.js","size":477848,"hash":"34a4e9c726beb4ea4917a1565b0acc6a9bb2e0f4f484cf39c5f81e373653a4e8"},{"path":"assets/dist-BUHcCtBw.js","size":304523,"hash":"3b5fa6184f3b40935ecf92e88f627d2cfa436539f0122bdf7c96e18b50c4398e"},{"path":"assets/engine.worker-BlqmZ1el.js","size":10497,"hash":"f621b6cf6fd6bb63cdbe947e7726a4c1820ff3b18ec065da70ce1a0f4c95ddc3"},{"path":"assets/export-B_-Mpv1M.js","size":5448,"hash":"d5008514b36a039132f40c51a3ba8cf3e9126970e48ead49a38d52b791a7e172"},{"path":"assets/files-49mpOeQh.js","size":385,"hash":"a670844413f8d031939a591b8af4d05b4223de254fa44859370c86f100474d8a"},{"path":"assets/index-4Z8pEqel.js","size":382320,"hash":"4eec0302c173e5c03069dce8239f9219fb2f3e55142395ffdf33438b2b43d4b0"},{"path":"assets/index-CMRj4YtJ.css","size":18067,"hash":"31bb2fdeca9fb83c99e696edb39847a7d9edb05954cfb3c3eded973d2c7425ed"},{"path":"assets/pdf-uZyOEVqe.js","size":466988,"hash":"5d2dcb18ab71e412e94734923ed8a1984cbcbe0208ccb6b416e583dc55025fe3"},{"path":"assets/pdf.worker.min-BbW7gAor.js","size":87,"hash":"61b388eeec3bf40c931cf26678f05f95f08822a8176a0b920aa1a7901420e061"},{"path":"assets/pdf.worker.min-Dr1KORA9.mjs","size":1286284,"hash":"cd10f3bdfa9bb5eb7632776675385f5948f4b09afe6b8b563b6199aa99d5da52"},{"path":"assets/pdfmake-CJ_b8fZC.js","size":1318551,"hash":"21e2d89999f1fc279d746d23b7c3df4d17e1793271262e49738a5b7c0bd65b12"},{"path":"fonts/DejaVuSans.ttf","size":759720,"hash":"57f73e11f51999432bf7ab22ce55b6f945d5eca1bf824404cfa9ec2e3718c84e"},{"path":"fonts/DejaVuSerif-Bold.ttf","size":356668,"hash":"aac3f559445d23f0f567a243f91f3f6ad6cb4b5cafa1521a3479fffe0637f0bd"},{"path":"fonts/DejaVuSerif-BoldItalic.ttf","size":348020,"hash":"ed336a3d81f5a2d6a3d12c16dda400b28ba7304792254fc9e96c0d6835fbeab2"},{"path":"fonts/DejaVuSerif-Italic.ttf","size":346544,"hash":"d843bf414381dd64b89e6c7c954075657b74168521f02b30e11d308558eda1d2"},{"path":"fonts/DejaVuSerif.ttf","size":380660,"hash":"8cb29f7db250ebb2551a6ce2c1e0bfd5a0eb520e9e233370db0493e82e1f36f7"},{"path":"fonts/LICENSE.txt","size":3857,"hash":"e81d9dced49fea2a7d576cbea283873de58563c5d488f954deb282843c3ea79c"},{"path":"icon-180.png","size":8791,"hash":"03f8e18df59c7e02c140fb72ae86a00d4695dd37f66816846031e62717a34e54"},{"path":"icon-192.png","size":9324,"hash":"1f93147959df7adb7689b6e4eaa1f1c52fcf938eed2b1be02d2b1f4efdd27ae3"},{"path":"icon-512.png","size":28485,"hash":"549e6de443d4e7c6e33154db592a5489320b833b1a12dcf63132afbf5c8fd805"},{"path":"index.html","size":1212,"hash":"d4a4f95629d6dd34b8e6916afa919195d36a5b69f190b3e38bb8fcd2a1686fa5"},{"path":"manifest.webmanifest","size":509,"hash":"86fe3551f2558715480dee0ef47f9de7fac003cb031feb9ceb524e5db584197b"},{"path":"mark.svg","size":898,"hash":"a1015cbc5dab8c30ce3520970d3d631ecc14962be265d611ead789c7d4fbbc05"},{"path":"maskable.png","size":26160,"hash":"73805ce764143456ae84d9e8192ee80b5009b46dd0ae3735ca552ab55a963e8d"}]};
// Only an entirely verified release can finish installing. A waiting worker
// activates on user request or after all windows have closed.
const scope = self.registration.scope;
const prefix = "essaylab-shell:" + new URL(scope).pathname + ":";
const key = prefix + catalog.build;
const url = (p) => new URL(p === "index.html" ? "./" : p, scope).href;
const total = catalog.items.length;
const bytes = catalog.items.reduce((n, i) => n + i.size, 0);
const paths = new Set(catalog.items.map((i) => url(i.path)));
function status(done, extra = {}) {
  return {
    kind: "offline",
    build: catalog.build,
    bytes,
    total,
    done,
    ...extra,
  };
}
async function valid(response, file) {
  if (!response || !response.ok || response.redirected) return false;
  const data = await response.arrayBuffer();
  if (data.byteLength !== file.size) return false;
  const hash = Array.from(
    new Uint8Array(await crypto.subtle.digest("SHA-256", data)),
    (v) => v.toString(16).padStart(2, "0"),
  ).join("");
  return hash === file.hash;
}
async function prepare(repair, send) {
  const cache = await caches.open(key);
  let done = 0;
  for (const f of catalog.items) {
    const u = url(f.path);
    if (!(await valid(await cache.match(u), f))) {
      if (!repair) throw Error("Missing or damaged file · " + f.path);
      const r = await fetch(u, {
        cache: "no-store",
        credentials: "same-origin",
      });
      if (!(await valid(r.clone(), f)))
        throw Error("Version or integrity mismatch · " + f.path);
      await cache.put(u, r);
      if (!(await valid(await cache.match(u), f)))
        throw Error("Unable to retain " + f.path);
    }
    send(status(++done));
  }
  send(status(done, { complete: true }));
}
async function broadcast(message) {
  for (const c of await self.clients.matchAll({ includeUncontrolled: true }))
    c.postMessage(message);
}
self.addEventListener("install", (e) =>
  e.waitUntil(
    prepare(true, (m) => broadcast(m)).catch(async (err) => {
      await broadcast(status(0, { error: String(err) }));
      throw err;
    }),
  ),
);
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("message", (e) => {
  const send = (m) => e.source?.postMessage(m);
  if (e.data === "activate")
    e.waitUntil(
      prepare(false, () => {})
        .then(() => self.skipWaiting())
        .catch((error) => send(status(0, { error: String(error) }))),
    );
  if (["verify", "repair"].includes(e.data))
    e.waitUntil(
      prepare(e.data === "repair", send).catch((error) =>
        send(status(0, { error: String(error) })),
      ),
    );
  if (e.data === "cleanup")
    e.waitUntil(
      (async () => {
        if (self.registration.waiting || self.registration.installing) return;
        const older = (await caches.keys()).filter(
          (k) => k.startsWith(prefix) && k !== key,
        );
        for (const k of older.slice(0, -1)) await caches.delete(k);
      })(),
    );
});
self.addEventListener("fetch", (e) => {
  const r = e.request,
    u = new URL(r.url);
  if (
    r.method !== "GET" ||
    !r.url.startsWith(scope) ||
    u.origin !== location.origin
  )
    return;
  const path =
    r.mode === "navigate" ? url("index.html") : u.origin + u.pathname;
  if (!paths.has(path)) return;
  e.respondWith(
    (async () => {
      const cache = await caches.open(key);
      const stored = await cache.match(path);
      if (stored) return stored;
      try {
        const live = await fetch(path, { cache: "no-store" });
        if (
          await valid(
            live.clone(),
            catalog.items.find((f) => url(f.path) === path),
          )
        ) {
          await cache.put(path, live.clone());
          return live;
        }
      } catch {}
      await broadcast(
        status(0, { error: "Repair offline resources while connected." }),
      );
      return new Response(
        "This resource is missing. Reconnect and repair EssayLab.",
        { status: 503 },
      );
    })(),
  );
});
