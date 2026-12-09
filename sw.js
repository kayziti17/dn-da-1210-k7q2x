/* Service worker: giữ trang chạy được khi mất mạng sau lần mở đầu tiên.
   Nhạc nền phát từ YouTube nên vẫn cần mạng. Đổi VERSION khi sửa file để điện thoại lấy bản mới. */
var VERSION = 'dn-v6';
var CORE = [
  './',
  'index.html',
  'style.css',
  'app.js',
  'loi-nhan.js',
  'fonts.css',
  'vendor/gsap.min.js',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
  'img/p01.jpg',
  'img/p04.jpg',
  'img/p05.jpg',
  'img/p06.jpg',
  'img/p07.jpg',
  'img/p09.jpg',
  'img/p10.jpg',
  'img/p11.jpg',
  'img/p12.jpg',
  'img/p13.jpg',
  'img/p14.jpg',
  'img/p15.jpg',
  'img/p17.jpg',
  'img/p18.jpg',
  'img/p19.jpg',
  'img/p20.jpg',
  'img/p23.jpg',
  'img/p24.jpg',
  'img/p27.jpg',
  'img/p28.jpg',
  'img/p29.jpg',
  'img/p30.jpg',
  'img/p31.jpg',
  'img/p32.jpg',
  'img/p35.jpg',
  'img/p36.jpg',
  'img/p37.jpg',
  'img/p38.jpg',
  'img/p39.jpg',
  'img/p40.jpg',
  'img/p41.jpg',
  'img/p42.jpg',
  'img/p44.jpg',
  'img/p45.jpg',
  'fonts/baloo-2-latin-500-normal.woff2',
  'fonts/baloo-2-latin-700-normal.woff2',
  'fonts/baloo-2-latin-800-normal.woff2',
  'fonts/baloo-2-latin-ext-500-normal.woff2',
  'fonts/baloo-2-latin-ext-700-normal.woff2',
  'fonts/baloo-2-latin-ext-800-normal.woff2',
  'fonts/baloo-2-vietnamese-500-normal.woff2',
  'fonts/baloo-2-vietnamese-700-normal.woff2',
  'fonts/baloo-2-vietnamese-800-normal.woff2',
  'fonts/nunito-latin-400-normal.woff2',
  'fonts/nunito-latin-600-normal.woff2',
  'fonts/nunito-latin-700-normal.woff2',
  'fonts/nunito-latin-800-normal.woff2',
  'fonts/nunito-latin-ext-400-normal.woff2',
  'fonts/nunito-latin-ext-600-normal.woff2',
  'fonts/nunito-latin-ext-700-normal.woff2',
  'fonts/nunito-latin-ext-800-normal.woff2',
  'fonts/nunito-vietnamese-400-normal.woff2',
  'fonts/nunito-vietnamese-600-normal.woff2',
  'fonts/nunito-vietnamese-700-normal.woff2',
  'fonts/nunito-vietnamese-800-normal.woff2',
  'fonts/pacifico-latin-400-normal.woff2',
  'fonts/pacifico-latin-ext-400-normal.woff2',
  'fonts/pacifico-vietnamese-400-normal.woff2'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(CORE.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;          // YouTube và các nguồn ngoài đi thẳng
  var code = req.mode === 'navigate' || /\.(html|js|css|webmanifest)$/.test(url.pathname) || url.pathname.slice(-1) === '/';
  if (code) {
    e.respondWith(fetch(req).then(function (res) {
      var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); return res;
    }).catch(function () { return caches.match(req, { ignoreSearch: true }).then(function (r) { return r || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()); }); }));
  } else {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (r) {
      return r || fetch(req).then(function (res) {
        var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); return res;
      });
    }));
  }
});
