/* =====================================================================
   Sinh nhật Diễm Anh - logic trang
   Muốn đổi ảnh, chú thích, nội dung phiếu quà: sửa khối CONFIG ngay bên dưới.
   Lời nhắn trong tấm thiệp: sửa file loi-nhan.js
   ===================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     CẤU HÌNH NỘI DUNG
     ------------------------------------------------------------------ */
  var CONFIG = {
    ten: 'Diễm Anh',
    // Nhạc nền phát từ YouTube (HIEUTHUHAI - SINH NHẬT). Đổi bài: thay videoId. Tắt nhạc: xóa cả dòng nhacNen. amLuong 0 đến 100.
    // gioiThieuDen = giây kết thúc đoạn nhạc dạo đầu (phát lúc mở quà), sau bài Happy Birthday thì nhạc chính vào từ giây này.
    nhacNen: { videoId: 'S7KA4tQ483o', amLuong: 45, gioiThieuDen: 10 },

    // 8 ảnh nằm sau 8 quả bóng bay
    anhBongBay: [
      { src: 'img/p01.jpg', pos: '40% 24%', cap: 'Hoa hồng và nụ cười' },
      { src: 'img/p07.jpg', pos: '50% 30%', cap: 'Đêm thành phố lấp lánh' },
      { src: 'img/p12.jpg', pos: '50% 28%', cap: 'Con bướm hồng nhỏ xinh' },
      { src: 'img/p13.jpg', pos: '50% 24%', cap: 'Đơn giản mà vẫn xinh' },
      { src: 'img/p14.jpg', pos: '50% 34%', cap: 'Cồn cát, gió và nắng' },
      { src: 'img/p19.jpg', pos: '50% 40%', cap: 'Nắng chiếu qua cửa sổ' },
      { src: 'img/p24.jpg', pos: '50% 22%', cap: 'Hôm nay ăn gì cũng ngon' },
      { src: 'img/p41.jpg', pos: '50% 40%', cap: 'Cười một cái là xong' }
    ],

    // chồng ảnh vuốt (chú thích ngắn thôi cho vừa khung)
    anhVuot: [
      { src: 'img/p23.jpg', pos: '50% 40%', cap: 'Váy trắng, cửa xưa' },
      { src: 'img/p06.jpg', pos: '50% 62%', cap: 'Áo dài đỏ, mùa hoa gạo' },
      { src: 'img/p05.jpg', pos: '50% 30%', cap: 'Tạo dáng cực nghiêm túc' },
      { src: 'img/p31.jpg', pos: '50% 40%', cap: 'Hai đứa chào kiểu nhà binh' },
      { src: 'img/p18.jpg', pos: '50% 45%', cap: 'Hoa tươi thua nụ cười' },
      { src: 'img/p20.jpg', pos: '50% 35%', cap: 'Pose này ai chỉ vậy' },
      { src: 'img/p42.jpg', pos: '50% 35%', cap: 'Ghé sát thêm chút nữa' },
      { src: 'img/p09.jpg', pos: '50% 35%', cap: 'Đang nghĩ gì đấy' },
      { src: 'img/p10.jpg', pos: '50% 28%', cap: 'Áo đỏ hợp lắm' },
      { src: 'img/p38.jpg', pos: '50% 50%', cap: 'Trái tim ngày 20/10' },
      { src: 'img/p17.jpg', pos: '50% 30%', cap: 'Nhìn một cái là mềm lòng' },
      { src: 'img/p35.jpg', pos: '50% 38%', cap: 'Ngày có hoa trong tay' },
      { src: 'img/p11.jpg', pos: '35% 30%', cap: 'Má hồng, áo hồng' },
      { src: 'img/p15.jpg', pos: '50% 32%', cap: 'Đêm nào cũng xinh' },
      { src: 'img/p37.jpg', pos: '50% 35%', cap: 'Góc nghiêng ghi điểm' }
    ],

    // 4 tấm trong photobooth (ảnh đôi) và lời gợi ý tạo dáng
    anhPhotobooth: [
      { src: 'img/p32.jpg', pos: '50% 40%', pose: 'Ghé sát nhau nào' },
      { src: 'img/p44.jpg', pos: '50% 40%', pose: 'Làm hình trái tim đi' },
      { src: 'img/p39.jpg', pos: '50% 40%', pose: 'Làm mặt dễ thương nhé' },
      { src: 'img/p45.jpg', pos: '50% 40%', pose: 'Làm mặt hề thôi' }
    ],

    // các dải ảnh photobooth thật
    dayAnh: [
      { src: 'img/p04.jpg', cap: 'Dải ảnh thật số 1' },
      { src: 'img/p28.jpg', cap: 'Dải ảnh thật số 2' },
      { src: 'img/p29.jpg', cap: 'Dải ảnh thật số 3' },
      { src: 'img/p30.jpg', cap: 'Dải ảnh thật số 4' },
      { src: 'img/p40.jpg', cap: 'Dải ảnh thật số 5' },
      { src: 'img/p36.jpg', cap: 'Dải ảnh thật số 6' }
    ],

    // 3 hộp quà (muốn đổi chữ trên phiếu thì sửa ở đây)
    quaTang: [
      { body: '#F2426E', lid: '#FF7A9C', rib: '#FFD66B', cc: '#F2426E',
        tieuDe: 'Phiếu một cái ôm', noiDung: 'Dùng bất cứ lúc nào, không cần giải thích.', hieuUng: 'tim' },
      { body: '#3E5BC4', lid: '#6B86E6', rib: '#FFD66B', cc: '#3E5BC4',
        tieuDe: 'Phiếu chọn quán ăn', noiDung: 'Hôm đó Diễm Anh quyết định, không ai được cãi.', hieuUng: 'timno' },
      { body: '#F2B705', lid: '#FFD966', rib: '#F2426E', cc: '#F2B705',
        tieuDe: 'Phiếu nhõng nhẽo', noiDung: 'Hiệu lực cả ngày, gia hạn vô thời hạn.', hieuUng: 'anh' }
    ],

    anhThiep: 'img/p27.jpg'
  };

  /* ------------------------------------------------------------------
     TIỆN ÍCH
     ------------------------------------------------------------------ */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, RM ? Math.min(ms, 60) : ms); }); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function center(el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height }; }
  function show(el) { el.classList.remove('is-hidden'); el.classList.remove('pop-in'); void el.offsetWidth; el.classList.add('pop-in'); }
  var hasGsap = !!window.gsap;
  if (hasGsap && RM) gsap.globalTimeline.timeScale(6);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  var toastTimer;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }

  /* ------------------------------------------------------------------
     ÂM THANH (tự tổng hợp bằng WebAudio, không cần file nhạc)
     ------------------------------------------------------------------ */
  var Snd = (function () {
    var ac = null, master = null, verb = null, muted = false, nbuf = null, wind = null;

    function init() {
      if (ac) { if (ac.state === 'suspended') ac.resume(); return ac; }
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { ac = new AC(); } catch (e) { return null; }
      master = ac.createGain(); master.gain.value = muted ? 0 : 0.85;
      var comp = ac.createDynamicsCompressor();
      master.connect(comp); comp.connect(ac.destination);
      var len = Math.floor(ac.sampleRate * 1.8), buf = ac.createBuffer(2, len, ac.sampleRate);
      for (var c = 0; c < 2; c++) {
        var d = buf.getChannelData(c);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
      }
      verb = ac.createConvolver(); verb.buffer = buf;
      var vg = ac.createGain(); vg.gain.value = 0.3; verb.connect(vg); vg.connect(master);
      var nl = ac.sampleRate * 1.5; nbuf = ac.createBuffer(1, nl, ac.sampleRate);
      var nd = nbuf.getChannelData(0); for (var j = 0; j < nl; j++) nd[j] = Math.random() * 2 - 1;
      return ac;
    }
    function out(node, wet) {
      node.connect(master);
      if (wet) { var s = ac.createGain(); s.gain.value = wet; node.connect(s); s.connect(verb); }
    }
    function bell(f, t, dur, vol, type) {
      if (!ac) return;
      t = t || 0; dur = dur || 0.9; vol = vol == null ? 0.16 : vol;
      var t0 = ac.currentTime + t, g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(vol, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      [[1, 1], [2, 0.26], [3, 0.09]].forEach(function (p) {
        var o = ac.createOscillator(); o.type = type || 'sine'; o.frequency.value = f * p[0];
        var og = ac.createGain(); og.gain.value = p[1]; o.connect(og); og.connect(g);
        o.start(t0); o.stop(t0 + dur + 0.05);
      });
      out(g, 0.35);
    }
    function noise(t, dur, o) {
      if (!ac) return; o = o || {};
      var t0 = ac.currentTime + (t || 0);
      var src = ac.createBufferSource(); src.buffer = nbuf; src.loop = true;
      var f = ac.createBiquadFilter(); f.type = o.type || 'highpass'; f.frequency.setValueAtTime(o.freq || 1200, t0); f.Q.value = o.q || 0.7;
      if (o.sweep) f.frequency.exponentialRampToValueAtTime(o.sweep, t0 + dur);
      var g = ac.createGain(); var v = o.vol == null ? 0.2 : o.vol;
      g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(v, t0 + (o.atk || 0.005));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(f); f.connect(g); out(g, o.wet || 0);
      src.start(t0, Math.random()); src.stop(t0 + dur + 0.05);
    }
    function drop(from, to, t, dur, vol) {
      if (!ac) return;
      var t0 = ac.currentTime + (t || 0), o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(from, t0); o.frequency.exponentialRampToValueAtTime(to, t0 + dur);
      g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); out(g, 0.1); o.start(t0); o.stop(t0 + dur + 0.05);
    }
    var N = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, Bb4: 466.16, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880 };
    var HB = [['C4', .75], ['C4', .25], ['D4', 1], ['C4', 1], ['F4', 1], ['E4', 2],
              ['C4', .75], ['C4', .25], ['D4', 1], ['C4', 1], ['G4', 1], ['F4', 2],
              ['C4', .75], ['C4', .25], ['C5', 1], ['A4', 1], ['F4', 1], ['E4', 1], ['D4', 1],
              ['Bb4', .75], ['Bb4', .25], ['A4', 1], ['F4', 1], ['G4', 1], ['F4', 2]];
    return {
      init: init,
      get on() { return !!ac; },
      setMuted: function (m) {
        muted = m;
        if (master) master.gain.setTargetAtTime(m ? 0 : 0.85, ac.currentTime, 0.04);
      },
      isMuted: function () { return muted; },
      pop: function () { if (!ac) return; noise(0, 0.09, { freq: 900 + Math.random() * 500, vol: 0.4 }); drop(420 + Math.random() * 120, 110, 0, 0.09, 0.22); },
      tick: function () { bell(1175, 0, 0.12, 0.07, 'triangle'); },
      beep: function () { bell(784, 0, 0.18, 0.09, 'triangle'); },
      shutter: function () { noise(0, 0.045, { freq: 2600, vol: 0.32 }); noise(0.075, 0.06, { freq: 1700, vol: 0.28 }); },
      print: function () { noise(0, 0.9, { type: 'bandpass', freq: 500, sweep: 1500, q: 3, vol: 0.07, atk: 0.1 }); },
      whoosh: function () { noise(0, 0.55, { type: 'bandpass', freq: 300, sweep: 2600, q: 1.2, vol: 0.2, atk: 0.2, wet: 0.2 }); },
      swipe: function () { noise(0, 0.22, { type: 'bandpass', freq: 700, sweep: 2200, q: 1.5, vol: 0.12, atk: 0.06 }); },
      boom: function () { drop(150, 38, 0, 0.55, 0.22); noise(0, 0.35, { type: 'lowpass', freq: 500, vol: 0.2 }); },
      crackle: function () { for (var i = 0; i < 5; i++) noise(0.18 + i * 0.07 + Math.random() * 0.04, 0.03, { freq: 4000, vol: 0.09 }); },
      blow: function () { noise(0, 0.7, { type: 'lowpass', freq: 1100, sweep: 300, vol: 0.28, atk: 0.04 }); },
      sparkle: function () {
        var s = [1318.5, 1568, 1976, 2349.3, 2637]; for (var i = 0; i < 5; i++) bell(s[i], i * 0.06, 0.6, 0.06);
      },
      note: function (name, vol) { bell(N[name] || 523, 0, 1.1, vol || 0.15); },
      windStart: function () {
        if (!ac || wind) return;
        var src = ac.createBufferSource(); src.buffer = nbuf; src.loop = true;
        var f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 0.6;
        var g = ac.createGain(); g.gain.value = 0; src.connect(f); f.connect(g); g.connect(master); src.start();
        wind = { src: src, g: g, f: f };
      },
      windSet: function (v) { if (wind) { wind.g.gain.setTargetAtTime(v * 0.28, ac.currentTime, 0.05); wind.f.frequency.setTargetAtTime(500 + v * 900, ac.currentTime, 0.05); } },
      windStop: function () { if (wind) { var w = wind; wind = null; w.g.gain.setTargetAtTime(0, ac.currentTime, 0.05); setTimeout(function () { try { w.src.stop(); } catch (e) {} }, 400); } },
      melody: function () {
        if (!ac) return 0;
        var beat = 0.46, t = 0.1;
        HB.forEach(function (n) { bell(N[n[0]], t, Math.max(0.7, n[1] * beat * 1.8), 0.17); t += n[1] * beat; });
        return t;
      }
    };
  })();

  /* ------------------------------------------------------------------
     NHẠC NỀN: phát qua trình phát YouTube (không tải bài hát về, không chép vào trang)
     ------------------------------------------------------------------ */
  var BGM = (function () {
    var C = CONFIG.nhacNen || {};
    var VID = C.videoId, VOL = C.amLuong || 45, INTRO = C.gioiThieuDen || 10;
    var p = null, ready = false, want = false, muted = false, cur = 0, timer = 0, duckT = 0, watch = 0;
    var phase = 'idle';            // idle, intro, wait, hb, main
    function setV(v) { cur = v; try { p.setVolume(Math.round(v)); } catch (e) {} }
    function fadeTo(v, ms, done) {
      clearInterval(timer); if (!ready) return;
      var from = cur, t0 = Date.now(); ms = ms || 800;
      timer = setInterval(function () {
        var k = Math.min(1, (Date.now() - t0) / ms); setV(from + (v - from) * k);
        if (k >= 1) { clearInterval(timer); if (done) done(); }
      }, 40);
    }
    function pause() { try { p.pauseVideo(); } catch (e) {} }
    function playFrom(sec, fade) {
      try { p.seekTo(sec, true); p.playVideo(); } catch (e) {}
      setV(0); fadeTo(VOL, fade || 1500);
    }
    function startIntro() {
      phase = 'intro'; playFrom(0, 1200);
      clearInterval(watch);
      watch = setInterval(function () {
        if (phase !== 'intro') { clearInterval(watch); return; }
        var t = 0; try { t = p.getCurrentTime(); } catch (e) {}
        if (t >= INTRO - 0.9) {
          clearInterval(watch); phase = 'wait';
          fadeTo(0, 800, pause);
        }
      }, 80);
    }
    function startMain() {
      phase = 'main'; clearInterval(watch); playFrom(INTRO, 1200);
    }
    function prepare() {
      if (!VID || p || !/^https?:$/.test(location.protocol)) return;
      var host = document.createElement('div'); host.className = 'bgm-host'; host.setAttribute('aria-hidden', 'true');
      host.innerHTML = '<div id="bgmPlayer"></div>'; document.body.appendChild(host);
      window.onYouTubeIframeAPIReady = function () {
        try {
          p = new YT.Player('bgmPlayer', {
            width: 200, height: 200, videoId: VID,
            playerVars: { controls: 0, disablekb: 1, playsinline: 1, rel: 0, fs: 0, iv_load_policy: 3, origin: location.origin },
            events: {
              onReady: function () { ready = true; setV(0); if (muted) p.mute(); if (want && phase === 'idle') startIntro(); },
              onStateChange: function (e) { if (e.data === 0 && phase === 'main') { playFrom(INTRO, 800); } },
              onError: function () { want = false; }
            }
          });
        } catch (e) {}
      };
      var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.async = true; document.head.appendChild(s);
    }
    return {
      prepare: prepare,
      // chạm hộp quà lần đầu: phát đoạn nhạc dạo đầu
      start: function () {
        if (want) return; want = true;
        if (ready && phase === 'idle') startIntro();
      },
      // khi vang bài Happy Birthday: tắt hẳn nhạc nền, bài kia hết mới vào đoạn nhạc chính từ đầu
      hb: function (ms) {
        if (!ready || !want) return;
        clearTimeout(duckT); clearInterval(watch); phase = 'hb';
        fadeTo(0, 500, pause);
        duckT = setTimeout(startMain, ms + 500);
      },
      setMuted: function (m) { muted = m; if (ready) { try { m ? p.mute() : p.unMute(); } catch (e) {} } }
    };
  })();

  /* ------------------------------------------------------------------
     PHÁO HOA, CONFETTI, TIM (vẽ trên canvas)
     ------------------------------------------------------------------ */
  var FX = (function () {
    var cv = $('#fx'), ctx = cv.getContext('2d');
    var W = 0, H = 0, ps = [], raf = 0, last = 0;
    var COL = ['#F2426E', '#FF8FB1', '#FFC2D1', '#FFD66B', '#8FD3FF', '#C8B5FF', '#8EE3B5', '#FFFFFF'];
    var BRIGHT = ['#FF5C8A', '#FFD66B', '#8FD3FF', '#C8B5FF', '#8EE3B5', '#FF9A4D', '#FFFFFF'];

    function size() {
      var d = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * d); cv.height = Math.round(H * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    window.addEventListener('resize', size); size();

    function add(p) {
      p.age = 0;
      if (ps.length > 1600) ps.splice(0, 120);
      ps.push(p);
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }
    function heartPath(s) {
      ctx.beginPath(); ctx.moveTo(0, s * .95);
      ctx.bezierCurveTo(-s * 1.5, -s * .1, -s * .8, -s * 1.15, 0, -s * .4);
      ctx.bezierCurveTo(s * .8, -s * 1.15, s * 1.5, -s * .1, 0, s * .95); ctx.closePath();
    }
    function sparklePath(s) {
      ctx.beginPath(); ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(0, 0, s, 0); ctx.quadraticCurveTo(0, 0, 0, s);
      ctx.quadraticCurveTo(0, 0, -s, 0); ctx.quadraticCurveTo(0, 0, 0, -s); ctx.closePath();
    }
    function phys(p, dt) {
      var d = Math.pow(p.drag, dt * 60);
      p.vy += p.g * dt; p.vx *= d; p.vy *= d;
      p.x += p.vx * dt; p.y += p.vy * dt;
    }
    function draw(p, dt) {
      var a = Math.min(1, (p.life - p.age) / 0.45);
      if (p.k === 'c') {
        phys(p, dt); p.rot += p.vr * dt; p.wob += p.wv * dt;
        ctx.save(); ctx.globalAlpha = a; ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.cos(p.wob));
        ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      } else if (p.k === 'h' || p.k === 's') {
        phys(p, dt); p.rot += p.vr * dt;
        ctx.save(); ctx.globalAlpha = a; ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        var pop = p.age < 0.18 ? p.age / 0.18 : 1; var sz = p.size * (0.4 + 0.6 * pop);
        if (p.k === 'h') heartPath(sz); else sparklePath(sz);
        ctx.fillStyle = p.color; ctx.fill();
        if (p.outline) { ctx.lineWidth = 1.8; ctx.strokeStyle = '#3B1330'; ctx.lineJoin = 'round'; ctx.stroke(); }
        ctx.restore();
      } else if (p.k === 'k') {
        phys(p, dt);
        var tw = p.tw ? (0.55 + 0.45 * Math.random()) : 1;
        ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(1, (p.life - p.age) / (p.life * 0.55))) * tw;
        if (p.add) ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = p.color; ctx.lineWidth = p.lw; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(p.x - p.vx * 0.045, p.y - p.vy * 0.045); ctx.lineTo(p.x, p.y); ctx.stroke();
        ctx.restore();
      } else if (p.k === 'r') {
        var t = p.age / p.life, e = 1 - Math.pow(1 - t, 3), e0 = 1 - Math.pow(1 - Math.max(0, t - 0.06), 3);
        p.x = p.x0 + (p.x1 - p.x0) * e; p.y = p.y0 + (p.y1 - p.y0) * e;
        var px = p.x0 + (p.x1 - p.x0) * e0, py = p.y0 + (p.y1 - p.y0) * e0;
        ctx.save(); if (p.add) ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = '#FFE9B0'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.globalAlpha = 0.9;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(p.x, p.y); ctx.stroke(); ctx.restore();
      }
    }
    function tick(now) {
      var dt = Math.min(0.034, (now - last) / 1000); last = now;
      ctx.clearRect(0, 0, W, H);
      for (var i = ps.length - 1; i >= 0; i--) {
        var p = ps[i]; p.age += dt;
        if (p.age >= p.life) { var end = p.end; ps[i] = ps[ps.length - 1]; ps.pop(); if (end) end(p); continue; }
        draw(p, dt);
        if (p.y > H + 80) { ps[i] = ps[ps.length - 1]; ps.pop(); }
      }
      if (ps.length) raf = requestAnimationFrame(tick);
      else { raf = 0; ctx.clearRect(0, 0, W, H); }
    }

    function confetti(x, y, o) {
      o = o || {};
      var n = o.count || 60, spread = o.spread == null ? 360 : o.spread, ang = o.angle == null ? 270 : o.angle, pw = o.power || 1;
      var cols = o.colors || COL, shapes = o.shapes || ['c', 'c', 'c', 'c', 'h', 's'];
      if (RM) n = Math.ceil(n / 3);
      for (var i = 0; i < n; i++) {
        var a = (ang + rnd(-spread / 2, spread / 2)) * Math.PI / 180, sp = rnd(220, 720) * pw, k = pick(shapes);
        add({
          k: k, x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: k === 'c' ? 900 : 700, drag: 0.955,
          rot: rnd(0, 6.28), vr: rnd(-9, 9), wob: rnd(0, 6), wv: rnd(6, 14), w: rnd(7, 13), h: rnd(4, 8),
          size: rnd(7, 12), color: pick(cols), life: rnd(1.8, 3.2), outline: k !== 'c'
        });
      }
    }
    function cannon(side) {
      var l = side === 'l';
      confetti(l ? -8 : W + 8, H + 8, { count: 80, spread: 38, angle: l ? -62 : -118, power: 1.9 });
    }
    function hearts(x, y, n) {
      if (RM) n = Math.ceil(n / 2);
      for (var i = 0; i < n; i++) {
        add({
          k: 'h', x: x + rnd(-14, 14), y: y + rnd(-10, 10), vx: rnd(-70, 70), vy: -rnd(130, 300), g: -10, drag: 0.975,
          rot: rnd(-.5, .5), vr: rnd(-1.5, 1.5), size: rnd(7, 12), color: pick(['#F2426E', '#FF8FB1', '#FFC2D1', '#FFD66B']),
          life: rnd(1.1, 1.9), outline: true
        });
      }
    }
    function sparkle(x, y) {
      add({
        k: 's', x: x + rnd(-6, 6), y: y + rnd(-6, 6), vx: rnd(-20, 20), vy: rnd(-10, 30), g: 40, drag: 0.98,
        rot: 0, vr: rnd(-2, 2), size: rnd(4, 8), color: pick(['#FFD66B', '#FFFFFF', '#FF8FB1', '#8FD3FF']), life: rnd(.5, .9), outline: false
      });
    }
    var showerTimer = null;
    function shower(ms) {
      if (showerTimer) clearInterval(showerTimer);
      var t0 = performance.now();
      showerTimer = setInterval(function () {
        if (performance.now() - t0 > (ms || 2400)) { clearInterval(showerTimer); showerTimer = null; return; }
        for (var i = 0; i < (RM ? 1 : 3); i++) {
          var k = pick(['h', 'h', 'h', 's']);
          add({
            k: k, x: rnd(0, W), y: -20, vx: rnd(-40, 40), vy: rnd(120, 260), g: 120, drag: 0.99, rot: rnd(-.6, .6), vr: rnd(-2, 2),
            size: rnd(8, 15), color: pick(['#F2426E', '#FF8FB1', '#FFC2D1', '#FFD66B', '#C8B5FF']), life: rnd(3, 4.6), outline: true
          });
        }
      }, 70);
    }
    function heartFormation(x, y, o) {
      o = o || {};
      var n = RM ? 20 : 54, k = (o.k || 13) * clamp(Math.min(W, H) / 600, 0.7, 1.15);
      for (var i = 0; i < n; i++) {
        var a = i / n * Math.PI * 2;
        var hx = 16 * Math.pow(Math.sin(a), 3), hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
        add({
          k: i % 3 === 0 ? 's' : 'h', x: x, y: y, vx: hx * k * 3.2, vy: hy * k * 3.2, g: 28, drag: 0.955,
          rot: 0, vr: rnd(-1, 1), size: rnd(6, 9), color: pick(o.colors || ['#F2426E', '#FF8FB1', '#FFD66B']), life: 2.6, outline: true
        });
      }
    }
    function firework(x, y, o) {
      o = o || {};
      var n = RM ? 26 : (o.count || 70), sc = clamp(Math.min(W, H) / 700, 0.62, 1.1);
      var main = o.color || pick(BRIGHT), alt = o.alt || pick(BRIGHT), add_ = o.add !== false;
      if (o.heart) {
        var kk = 13 * sc;
        for (var i = 0; i < 64; i++) {
          var a = i / 64 * Math.PI * 2;
          var hx = 16 * Math.pow(Math.sin(a), 3), hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
          add({ k: 'k', x: x, y: y, vx: hx * kk, vy: hy * kk, g: 40, drag: 0.972, lw: 3, color: main, life: rnd(1.5, 1.9), add: add_, tw: true });
        }
        return;
      }
      for (var j = 0; j < n; j++) {
        var ang = Math.random() * Math.PI * 2, sp = (j % 2 ? rnd(120, 230) : rnd(230, 400)) * sc;
        add({ k: 'k', x: x, y: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, g: 150, drag: 0.972, lw: rnd(2, 3.4), color: j % 3 ? main : alt, life: rnd(1.1, 1.9), add: add_, tw: true });
      }
      for (var m = 0; m < 10; m++) {
        add({ k: 'k', x: x, y: y, vx: rnd(-60, 60), vy: rnd(-60, 60), g: 120, drag: 0.98, lw: 2, color: '#FFFFFF', life: rnd(1.4, 2.2), add: add_, tw: true });
      }
    }
    function rocket(x, ty, o) {
      o = o || {};
      var x0 = x + rnd(-24, 24), y0 = H + 10;
      if (o.sound !== false) Snd.whoosh();
      add({
        k: 'r', x: x0, y: y0, x0: x0, y0: y0, x1: x, y1: ty, life: rnd(.62, .86), add: o.add !== false,
        end: function () {
          firework(x, ty, o);
          if (o.sound !== false) { Snd.boom(); Snd.crackle(); }
        }
      });
    }
    function viewport() { return { w: W, h: H }; }
    return { confetti: confetti, cannon: cannon, hearts: hearts, sparkle: sparkle, shower: shower, heartFormation: heartFormation, firework: firework, rocket: rocket, viewport: viewport };
  })();

  /* mưa ảnh (dùng ở hộp quà số 3 và trứng phục sinh) */
  function photoRain(srcs, n) {
    var vw = window.innerWidth, vh = window.innerHeight;
    for (var i = 0; i < (RM ? 5 : n || 16); i++) {
      (function (i) {
        var el = document.createElement('div'); el.className = 'rain';
        var w = rnd(64, 104); el.style.width = w + 'px'; el.style.height = w * 1.25 + 'px';
        var im = document.createElement('img'); im.src = srcs[i % srcs.length]; im.alt = ''; el.appendChild(im);
        document.body.appendChild(el);
        var x = rnd(-10, vw - w + 10), rot = rnd(-40, 40), dur = rnd(2600, 4200), dl = i * 140;
        var a = el.animate([
          { transform: 'translate(' + x + 'px,-160px) rotate(' + rot + 'deg)', opacity: 1 },
          { transform: 'translate(' + (x + rnd(-60, 60)) + 'px,' + (vh + 180) + 'px) rotate(' + (rot + rnd(-80, 80)) + 'deg)', opacity: 1 }
        ], { duration: dur, delay: dl, easing: 'cubic-bezier(.4,.1,.7,.9)', fill: 'both' });
        a.onfinish = function () { el.remove(); };
      })(i);
    }
  }

  /* ------------------------------------------------------------------
     HÌNH TRANG TRÍ (SVG vẽ tay, không dùng emoji)
     ------------------------------------------------------------------ */
  var PATHS = {
    heart: '<path d="M32 56C10 40 6 28 6 20a14 14 0 0 1 26-7 14 14 0 0 1 26 7c0 8-4 20-26 36z"/>',
    sparkle: '<path d="M32 4c2 16 8 22 28 28-20 6-26 12-28 28C30 44 24 38 4 32 24 26 30 20 32 4z"/>',
    star: '<path d="M32 5l8.4 17.5 19.1 2.6-13.9 13.3 3.5 19L32 48.4 14.9 57.4l3.5-19L4.5 25.1l19.1-2.6z"/>'
  };
  var DECO = {
    gate: [['heart', '#F2426E', '7%', '11%', 34, -12], ['star', '#FFD66B', '84%', '9%', 38, 14], ['sparkle', '#8FD3FF', '5%', '68%', 36, 0], ['heart', '#FFFFFF', '86%', '62%', 30, 18], ['sparkle', '#C8B5FF', '76%', '88%', 30, 0], ['star', '#8EE3B5', '10%', '90%', 26, -10]],
    balloons: [['sparkle', '#FFD66B', '4%', '16%', 30, 0], ['heart', '#FF8FB1', '88%', '14%', 28, 16], ['star', '#C8B5FF', '90%', '70%', 28, -8], ['sparkle', '#F2426E', '6%', '82%', 26, 0]],
    deck: [['heart', '#F2426E', '6%', '12%', 30, -14], ['sparkle', '#8FD3FF', '86%', '16%', 32, 0], ['star', '#FF8FB1', '88%', '74%', 30, 12], ['heart', '#C8B5FF', '5%', '78%', 28, 10]],
    gifts: [['star', '#FFD66B', '6%', '12%', 32, -10], ['heart', '#F2426E', '88%', '10%', 30, 14], ['sparkle', '#FFFFFF', '90%', '72%', 32, 0], ['heart', '#FF8FB1', '4%', '80%', 28, -12]],
    letter: [['heart', '#F2426E', '6%', '10%', 32, -14], ['sparkle', '#FFFFFF', '88%', '14%', 34, 0], ['star', '#FFD66B', '90%', '68%', 30, 12], ['heart', '#FFFFFF', '5%', '76%', 28, 14], ['sparkle', '#8FD3FF', '82%', '90%', 28, 0]]
  };
  function buildDeco() {
    $$('.deco').forEach(function (box) {
      var set = DECO[box.getAttribute('data-deco')] || [];
      box.innerHTML = set.map(function (d, i) {
        return '<svg class="ico" viewBox="0 0 64 64" fill="' + d[1] + '" stroke="#3B1330" stroke-width="5" stroke-linejoin="round" aria-hidden="true" style="--x:' + d[2] + ';--y:' + d[3] + ';--s:' + d[4] + 'px;--r:' + d[5] + 'deg;--d:' + (4 + (i % 3)) + 's;--dl:-' + (i * 0.9).toFixed(1) + 's">' + PATHS[d[0]] + '</svg>';
      }).join('');
    });
  }

  /* ------------------------------------------------------------------
     ĐIỀU HƯỚNG CÁC MÀN
     ------------------------------------------------------------------ */
  var ORDER = ['gate', 'cake', 'balloons', 'deck', 'booth', 'gifts', 'letter'];
  var unlocked = { gate: true };
  var current = 'gate';
  var onEnter = {};

  function buildHud() {
    var hud = $('#hud');
    hud.innerHTML = ORDER.map(function (id, i) {
      var title = $('#' + id).getAttribute('data-title');
      return '<li><button type="button" aria-label="Màn ' + (i + 1) + ': ' + esc(title) + '" disabled><svg viewBox="0 0 64 64" aria-hidden="true">' + PATHS.heart + '</svg></button></li>';
    }).join('');
    $$('button', hud).forEach(function (b, i) {
      b.addEventListener('click', function () {
        var el = $('#' + ORDER[i]); if (!el.hidden) el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
      });
    });
    updateHud();
  }
  function updateHud() {
    $$('#hud button').forEach(function (b, i) {
      var id = ORDER[i];
      b.disabled = !unlocked[id];
      b.classList.toggle('on', !!unlocked[id]);
      b.classList.toggle('now', id === current);
    });
  }
  function openScene(id) {
    var el = $('#' + id); if (!el) return;
    var first = el.hidden;
    el.hidden = false; unlocked[id] = true; current = id; updateHud();
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); });
    });
    if (first && onEnter[id]) onEnter[id]();
  }
  function watchCurrent() {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && e.intersectionRatio >= 0.45) { current = e.target.id; updateHud(); }
      });
    }, { threshold: [0.45, 0.7] });
    ORDER.forEach(function (id) { io.observe($('#' + id)); });
  }

  /* ------------------------------------------------------------------
     1. MỞ QUÀ
     ------------------------------------------------------------------ */
  function initCountdown() {
    var el = $('#countdown');
    function render() {
      var n = new Date();
      if (n.getMonth() === 11 && n.getDate() === 10) { el.textContent = 'Hôm nay là sinh nhật của ' + CONFIG.ten; return; }
      var t = new Date(n.getFullYear(), 11, 10, 0, 0, 0), diff = t - n;
      if (diff > 0) {
        var d = Math.floor(diff / 864e5), h = Math.floor(diff % 864e5 / 36e5), m = Math.floor(diff % 36e5 / 6e4), s = Math.floor(diff % 6e4 / 1e3);
        el.textContent = 'Còn ' + (d > 0 ? d + ' ngày ' : '') + h + ' giờ ' + m + ' phút ' + (s < 10 ? '0' : '') + s + ' giây là đến sinh nhật ' + CONFIG.ten;
      } else {
        el.textContent = 'Sinh nhật ' + CONFIG.ten + ', ngày 10 tháng 12';
      }
    }
    render(); setInterval(render, 1000);
  }

  function initGate() {
    var btn = $('#giftBtn'), lid = $('#giftLid'), bow = $('#giftBow'), pips = $$('#pips i'), hint = $('#giftHint');
    var taps = 0, busy = false;
    var HINTS = ['Còn hai lần nữa nè', 'Thêm một lần nữa thôi!'];
    btn.addEventListener('click', function () {
      if (busy) return;
      Snd.init(); BGM.start(); taps++;
      pips[taps - 1].classList.add('on');
      var c = center(btn);
      Snd.pop();
      FX.hearts(c.x, c.y - c.h * 0.1, 5 + taps * 3);
      FX.confetti(c.x, c.y - c.h * 0.15, { count: 12 * taps, spread: 120, angle: 270, power: 0.8 });
      var amp = 4 + taps * 4;
      gsap.fromTo('#gift', { rotation: 0 }, {
        keyframes: [{ rotation: -amp, duration: .07 }, { rotation: amp, duration: .09 }, { rotation: -amp * .7, duration: .09 }, { rotation: amp * .5, duration: .08 }, { rotation: 0, duration: .1 }],
        transformOrigin: '50% 92%'
      });
      if (taps < 3) {
        gsap.to(lid, { y: -7 * taps, duration: .26, ease: 'back.out(3)' });
        gsap.to(bow, { rotation: taps * 5, transformOrigin: '50% 100%', duration: .3 });
        hint.textContent = HINTS[taps - 1];
        return;
      }
      busy = true; btn.disabled = true;
      hint.textContent = 'Bùm!';
      Snd.whoosh(); setTimeout(function () { Snd.sparkle(); }, 200);
      gsap.to(lid, { y: -280, x: 90, rotation: 30, opacity: 0, duration: .8, ease: 'power2.out' });
      gsap.to(bow, { y: -30, rotation: -20, duration: .5 });
      gsap.fromTo('#giftBody', { scale: 1 }, { keyframes: [{ scale: 1.08, duration: .12 }, { scale: 1, duration: .4, ease: 'elastic.out(1,.4)' }], transformOrigin: '50% 100%' });
      FX.cannon('l'); FX.cannon('r');
      FX.confetti(c.x, c.y, { count: 130, spread: 360, power: 1.2 });
      setTimeout(function () { openScene('cake'); }, 1100);
    });
  }

  /* ------------------------------------------------------------------
     2. THỔI NẾN
     ------------------------------------------------------------------ */
  function initCake() {
    var scene = $('#cake'), stage = $('#cakeStage'), btn = $('#blowBtn'), ring = $('#blowRing'),
        hint = $('#blowHint'), mic = $('#micBtn'), name = $('#partyName');

    // nền sao + lớp tối
    var stars = $('.stars', scene), sh = '';
    for (var i = 0; i < 46; i++) {
      var s = rnd(2, 4.5).toFixed(1);
      sh += '<i style="--x:' + rnd(2, 98).toFixed(1) + '%;--y:' + rnd(2, 98).toFixed(1) + '%;--s:' + s + 'px;--d:' + rnd(2, 5).toFixed(1) + 's;--dl:-' + rnd(0, 4).toFixed(1) + 's"></i>';
    }
    stars.innerHTML = sh;
    var dark = document.createElement('div'); dark.className = 'cake__dark'; scene.insertBefore(dark, scene.firstChild);

    // tên: mỗi chữ là một phím đàn
    var cols = ['#FFFFFF', '#FFD66B', '#FF8FB1', '#8FD3FF', '#8EE3B5', '#C8B5FF', '#FFFFFF', '#FFD66B'];
    var notes = ['C5', 'D5', 'E5', 'G5', 'A5', 'G5', 'E5', 'D5'];
    name.innerHTML = Array.from(CONFIG.ten).map(function (ch, i) {
      if (ch === ' ') return '<span class="ch sp" style="--i:' + i + '" aria-hidden="true">&nbsp;</span>';
      return '<span class="ch" style="--i:' + i + ';--c:' + cols[i % cols.length] + '" data-n="' + notes[i % notes.length] + '" aria-hidden="true">' + esc(ch) + '</span>';
    }).join('');
    $$('.ch:not(.sp)', name).forEach(function (el) {
      el.addEventListener('click', function () {
        if (!scene.classList.contains('is-party')) return;
        Snd.init(); Snd.note(el.getAttribute('data-n'), 0.18);
        var c = center(el); FX.hearts(c.x, c.y, 4); FX.sparkle(c.x, c.y);
        gsap.fromTo(el, { y: 0, scale: 1, rotation: 0 }, { keyframes: [{ y: -26, scale: 1.18, rotation: rnd(-12, 12), duration: .16, ease: 'power2.out' }, { y: 0, scale: 1, rotation: 0, duration: .55, ease: 'bounce.out' }] });
      });
    });

    var charge = 0, holding = false, hRaf = 0, hLast = 0, blown = false, listening = false, micStream = null, micCtx = null;

    function apply(v) {
      stage.style.setProperty('--blow', v.toFixed(3));
      ring.style.strokeDashoffset = (339.3 * (1 - v)).toFixed(1);
      Snd.windSet(v);
    }
    function holdLoop(t) {
      var dt = Math.min(0.05, (t - hLast) / 1000); hLast = t;
      if (!listening) {
        charge = clamp(charge + (holding ? dt / 1.15 : -dt * 1.6), 0, 1);
        apply(charge);
        if (charge >= 1) { blowOut(); return; }
      }
      hRaf = (holding || charge > 0 || listening) ? requestAnimationFrame(holdLoop) : 0;
      if (!hRaf) Snd.windStop();
    }
    function startHold() {
      if (blown) return;
      Snd.init(); Snd.windStart();
      holding = true; btn.classList.add('is-hold');
      if (!hRaf) { hLast = performance.now(); hRaf = requestAnimationFrame(holdLoop); }
    }
    function endHold() { holding = false; btn.classList.remove('is-hold'); }
    btn.addEventListener('pointerdown', function (e) { e.preventDefault(); try { btn.setPointerCapture(e.pointerId); } catch (x) {} startHold(); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (ev) { btn.addEventListener(ev, endHold); });
    btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    btn.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); startHold(); } });
    btn.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') endHold(); });
    btn.addEventListener('blur', endHold);

    function stopMic() {
      listening = false;
      if (micStream) { micStream.getTracks().forEach(function (t) { t.stop(); }); micStream = null; }
      if (micCtx) { try { micCtx.close(); } catch (e) {} micCtx = null; }
      mic.textContent = 'Hoặc thổi thẳng vào micro';
    }
    mic.addEventListener('click', function () {
      if (blown) return;
      if (listening) { stopMic(); hint.textContent = 'Giữ chặt nút cho tới khi nến tắt'; return; }
      Snd.init();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { hint.textContent = 'Máy này chưa dùng được micro, hãy giữ nút để thổi nhé'; return; }
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then(function (stream) {
        micStream = stream; listening = true;
        var AC = window.AudioContext || window.webkitAudioContext; micCtx = new AC();
        var src = micCtx.createMediaStreamSource(stream), an = micCtx.createAnalyser(); an.fftSize = 1024; src.connect(an);
        var buf = new Float32Array(an.fftSize), hot = 0, t0 = performance.now(), prev = performance.now();
        mic.textContent = 'Tắt micro'; hint.textContent = 'Đang nghe... thổi thật mạnh vào micro nhé';
        if (!hRaf) { hLast = performance.now(); hRaf = requestAnimationFrame(holdLoop); }
        (function loop() {
          if (!listening) return;
          var now = performance.now(), dt = (now - prev) / 1000; prev = now;
          an.getFloatTimeDomainData(buf);
          var sum = 0; for (var i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
          var rms = Math.sqrt(sum / buf.length);
          hot = rms > 0.09 ? hot + dt : Math.max(0, hot - dt * 2);
          charge = clamp(hot / 0.55, 0, 1); apply(charge);
          if (hot > 0.55) { blowOut(); return; }
          if (now - t0 > 40000) { stopMic(); hint.textContent = 'Hết giờ nghe, hãy giữ nút để thổi nhé'; return; }
          requestAnimationFrame(loop);
        })();
      }).catch(function () { hint.textContent = 'Chưa cho phép micro, hãy giữ nút để thổi nhé'; });
    });

    function blowOut() {
      if (blown) return; blown = true; holding = false; stopMic(); apply(1);
      Snd.windStop(); Snd.blow();
      scene.classList.add('is-out');
      hint.textContent = 'Điều ước đã bay lên rồi';
      setTimeout(party, RM ? 100 : 1150);
    }

    var ambient = null, visible = true;
    function party() {
      scene.classList.add('is-party');
      BGM.hb(Snd.melody() * 1000);
      var vp = FX.viewport();
      var seq = [[.5, .26, 0], [.2, .36, 380], [.8, .32, 760], [.36, .22, 1200], [.66, .24, 1500]];
      seq.forEach(function (s) { setTimeout(function () { FX.rocket(vp.w * s[0], vp.h * s[1], {}); }, s[2]); });
      setTimeout(function () { FX.cannon('l'); FX.cannon('r'); }, 500);
      setTimeout(function () { var v = FX.viewport(); FX.rocket(v.w * .5, v.h * .3, { heart: true, color: '#FF6B9A' }); }, 2100);
      setTimeout(function () { FX.cannon('l'); FX.cannon('r'); }, 2600);
      if (!RM) ambient = setInterval(function () {
        if (!visible || document.hidden) return;
        var v = FX.viewport();
        FX.rocket(rnd(v.w * .15, v.w * .85), rnd(v.h * .14, v.h * .42), {});
      }, 2400);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0.3 }).observe(scene);
    }

    $('#cakeNext').addEventListener('click', function () { openScene('balloons'); });
    onEnter.cake = function () { /* nến đã sáng sẵn */ };
  }

  /* ------------------------------------------------------------------
     3. BÓNG BAY
     ------------------------------------------------------------------ */
  function initBalloons() {
    var data = CONFIG.anhBongBay, sky = $('#sky'), lines = $('#lines'), counter = $('#balloonCount');
    var BCOL = ['#F2426E', '#FFD66B', '#8FD3FF', '#C8B5FF', '#8EE3B5', '#FF8FB1', '#FF9A4D', '#5B7BE0'];
    var POS = [['4%', '4%'], ['27%', '16%'], ['50%', '2%'], ['73%', '14%'], ['12%', '50%'], ['36%', '58%'], ['59%', '46%'], ['78%', '56%']];
    var popped = 0, total = data.length;
    counter.textContent = '0/' + total;

    // dây phơi ảnh: 2 hàng x 4 ô
    var slots = [];
    for (var r = 0; r < 2; r++) {
      var line = document.createElement('div'); line.className = 'line';
      for (var c = 0; c < 4; c++) {
        var slot = document.createElement('div'); slot.className = 'slot';
        slot.innerHTML = '<div class="slot__ghost" aria-hidden="true">?</div>';
        line.appendChild(slot); slots.push(slot);
      }
      lines.appendChild(line);
    }

    data.forEach(function (d, i) {
      var col = BCOL[i % BCOL.length];
      var b = document.createElement('button'); b.type = 'button'; b.className = 'balloon';
      b.setAttribute('aria-label', 'Quả bóng số ' + (i + 1) + ', chạm để làm nổ');
      b.style.cssText = '--x:' + POS[i][0] + ';--y:' + POS[i][1] + ';--c:' + col + ';--d:' + (3.8 + (i % 4) * 0.55).toFixed(2) + 's;--dl:-' + (i * 0.7).toFixed(1) + 's;--sx:' + (i % 2 ? 8 : -8) + 'px';
      b.innerHTML = '<svg viewBox="0 0 80 122" aria-hidden="true">' +
        '<path d="M40 88C31 98 49 108 40 122" fill="none" stroke="#3B1330" stroke-width="3" stroke-linecap="round"/>' +
        '<path class="bl" d="M40 78l-7 11h14z" stroke="#3B1330" stroke-width="4" stroke-linejoin="round"/>' +
        '<ellipse class="bl" cx="40" cy="40" rx="33" ry="39" stroke="#3B1330" stroke-width="5"/>' +
        '<ellipse cx="27" cy="26" rx="6" ry="11" fill="#fff" opacity=".6" transform="rotate(24 27 26)"/></svg>';
      b.addEventListener('click', function () { pop(b, i, col); });
      sky.appendChild(b);
    });

    function pop(b, i, col) {
      if (b.dataset.done) return; b.dataset.done = '1';
      Snd.init(); Snd.pop();
      var c = center(b);
      FX.confetti(c.x, c.y - c.h * 0.1, { count: 30, power: 0.8, colors: [col, '#FFFFFF', '#FFD66B', '#FF8FB1'] });
      var svg = $('svg', b);
      gsap.to(svg, { scale: 1.35, opacity: 0, duration: .16, ease: 'power2.out', transformOrigin: '50% 40%', onComplete: function () { b.style.visibility = 'hidden'; b.disabled = true; } });
      reveal(i);
      popped++; counter.textContent = popped + '/' + total;
      if (popped === total) done();
    }
    function reveal(i) {
      var d = data[i], slot = slots[i];
      var ghost = $('.slot__ghost', slot); if (ghost) ghost.style.display = 'none';
      var pol = document.createElement('button'); pol.type = 'button'; pol.className = 'polaroid';
      pol.setAttribute('aria-label', d.cap + ', chạm để xem ảnh lớn');
      pol.style.setProperty('--sd', (-i * 0.6) + 's');
      pol.innerHTML = '<img src="' + d.src + '" alt="' + esc(d.cap) + '" style="object-position:' + d.pos + '" draggable="false">';
      slot.appendChild(pol);
      gsap.fromTo(pol, { opacity: 0, scale: .5, rotation: 22 }, {
        opacity: 1, scale: 1, rotation: 0, duration: .95, ease: 'elastic.out(1,.5)', transformOrigin: '50% 0',
        onComplete: function () { pol.classList.add('is-in'); }
      });
      pol.addEventListener('click', function () { var c = center(pol); FX.hearts(c.x, c.y, 5); Lightbox.open(d.src, d.cap); });
    }
    function done() {
      setTimeout(function () {
        FX.cannon('l'); FX.cannon('r'); Snd.sparkle(); toast('Đủ ' + total + ' bức ảnh rồi!');
        gsap.to(sky, { height: 0, marginTop: 0, duration: .9, ease: 'power3.inOut' });
        show($('#balloonNext'));
      }, 500);
    }
    $('#balloonNext').addEventListener('click', function () { openScene('deck'); });
  }

  /* ------------------------------------------------------------------
     4. CHỒNG ẢNH VUỐT
     ------------------------------------------------------------------ */
  function initDeck() {
    var data = CONFIG.anhVuot, stack = $('#deckStack'), counter = $('#deckCount'), N = data.length;
    var cards = data.map(function (d, i) {
      var f = document.createElement('figure'); f.className = 'dcard';
      f.style.setProperty('--tape', (i % 2 ? 4 : -5) + 'deg');
      f.innerHTML = '<img src="' + d.src + '" alt="' + esc(d.cap) + '" draggable="false" style="object-position:' + d.pos + '"><figcaption>' + esc(d.cap) + '</figcaption>';
      stack.appendChild(f); return f;
    });
    var order = data.map(function (_, i) { return i; });
    var SLOT = [{ x: 0, y: 0, r: -1.2, s: 1 }, { x: 7, y: 11, r: 3.2, s: .955 }, { x: -8, y: 21, r: -3.6, s: .91 }, { x: 5, y: 30, r: 2.4, s: .865 }];
    var seen = 0, animating = false, drag = null, flyer = null;
    counter.textContent = '1/' + N;

    function layout() {
      order.forEach(function (ci, d) {
        var c = cards[ci]; if (c === flyer) return;
        if (d < 4) {
          var s = SLOT[d];
          c.style.transform = 'translate3d(' + s.x + 'px,' + s.y + 'px,0) rotate(' + s.r + 'deg) scale(' + s.s + ')';
          c.style.opacity = '1'; c.style.zIndex = String(10 - d);
        } else {
          c.style.transform = 'translate3d(0,34px,0) scale(.82)'; c.style.opacity = '0'; c.style.zIndex = '1';
        }
        c.setAttribute('aria-hidden', d ? 'true' : 'false');
      });
    }
    layout();

    function fling(dir) {
      if (animating) return; animating = true;
      var top = cards[order[0]]; flyer = top;
      top.classList.remove('is-drag'); top.classList.add('is-fly');
      top.style.transform = 'translate3d(' + (dir * window.innerWidth * 1.1) + 'px,' + rnd(-30, 40) + 'px,0) rotate(' + (dir * rnd(18, 32)) + 'deg)';
      top.style.opacity = '0';
      Snd.init(); Snd.swipe();
      if (seen % 3 === 2) { var c = center(stack); FX.hearts(c.x, c.y, 5); }
      order.push(order.shift()); seen++;
      counter.textContent = (seen % N + 1) + '/' + N;
      layout();
      if (seen >= N - 1 && $('#deckNext').classList.contains('is-hidden')) { show($('#deckNext')); }
      setTimeout(function () {
        top.classList.remove('is-fly'); top.classList.add('is-reset'); flyer = null; layout();
        void top.offsetWidth; top.classList.remove('is-reset'); animating = false;
      }, 450);
    }

    stack.addEventListener('pointerdown', function (e) {
      if (animating || drag) return;
      var top = cards[order[0]]; if (!top.contains(e.target)) return;
      drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0, vx: 0, lx: e.clientX, lt: performance.now(), moved: false };
      top.classList.add('is-drag');
      try { stack.setPointerCapture(e.pointerId); } catch (x) {}
    });
    stack.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var top = cards[order[0]], now = performance.now();
      drag.dx = e.clientX - drag.x0; drag.dy = e.clientY - drag.y0;
      drag.vx = (e.clientX - drag.lx) / Math.max(1, now - drag.lt); drag.lx = e.clientX; drag.lt = now;
      if (Math.abs(drag.dx) > 6 || Math.abs(drag.dy) > 6) drag.moved = true;
      top.style.transform = 'translate3d(' + drag.dx + 'px,' + (drag.dy * 0.4) + 'px,0) rotate(' + (drag.dx * 0.07) + 'deg)';
    });
    function endDrag(e, cancel) {
      if (!drag || e.pointerId !== drag.id) return;
      var top = cards[order[0]], d = drag; drag = null; top.classList.remove('is-drag');
      if (cancel) { layout(); return; }
      if (!d.moved) { fling(1); return; }
      if (Math.abs(d.dx) > 70 || Math.abs(d.vx) > 0.45) fling(d.dx >= 0 ? 1 : -1); else layout();
    }
    stack.addEventListener('pointerup', function (e) { endDrag(e, false); });
    stack.addEventListener('pointercancel', function (e) { endDrag(e, true); });
    stack.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); fling(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); fling(-1); }
    });
    $('#deckPrev').addEventListener('click', function () { fling(Math.random() < .5 ? -1 : 1); });
    $('#deckNext').addEventListener('click', function () { openScene('booth'); });
  }

  /* ------------------------------------------------------------------
     5. PHOTOBOOTH
     ------------------------------------------------------------------ */
  function initBooth() {
    var shots = CONFIG.anhPhotobooth, strip = $('#strip'), view = $('#view'), viewImg = $('#viewImg'), count = $('#count'),
        flash = $('#flash'), pose = $('#pose'), shutter = $('#shutter'), sub = $('#boothSub'), idle = $('#viewIdle');
    var frames = '';
    shots.forEach(function () { frames += '<div class="strip__frame"><img alt="" draggable="false"></div>'; });
    strip.innerHTML = frames + '<div class="strip__foot" id="stripFoot"><b>' + esc(CONFIG.ten) + '</b><span>10.12.2026</span></div>';
    var imgs = $$('.strip__frame img', strip);
    var i = 0, busy = false;
    pose.textContent = 'Bước vào rèm để bắt đầu';
    shutter.disabled = true;

    $('#enterBooth').addEventListener('click', function () {
      Snd.init(); Snd.whoosh();
      var tl = gsap.timeline({ onComplete: function () { $('#curtain').style.display = 'none'; } });
      tl.to($('#enterBooth'), { opacity: 0, scale: .9, duration: .2 })
        .to('.curtain__half--l', { xPercent: -104, duration: 1, ease: 'power3.inOut' }, 0.1)
        .to('.curtain__half--r', { xPercent: 104, duration: 1, ease: 'power3.inOut' }, 0.1);
      pose.textContent = 'Sẵn sàng chưa? Bấm chụp nhé';
      shutter.disabled = false; sub.textContent = 'Tấm 1 trên ' + shots.length;
      setTimeout(Snd.sparkle, 500);
    });

    function tickNum(n) {
      count.textContent = n; count.classList.remove('tick'); void count.offsetWidth; count.classList.add('tick');
    }
    shutter.addEventListener('click', async function () {
      if (busy || i >= shots.length) return; busy = true; shutter.disabled = true;
      Snd.init();
      var s = shots[i];
      pose.textContent = s.pose;
      for (var n = 3; n >= 1; n--) { tickNum(n); Snd.beep(); await wait(780); }
      count.textContent = '';
      flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go');
      Snd.shutter();
      viewImg.src = s.src; viewImg.style.objectPosition = s.pos; viewImg.alt = s.pose;
      idle.style.opacity = 0; viewImg.classList.add('on');
      FX.sparkle(center(view).x, center(view).y);
      await wait(900);
      var im = imgs[i]; im.src = s.src; im.style.objectPosition = s.pos; im.classList.add('print'); Snd.print();
      await wait(1100);
      if (i + 1 < shots.length) { viewImg.classList.remove('on'); idle.style.opacity = ''; }
      i++;
      if (i < shots.length) {
        busy = false; shutter.disabled = false; shutter.textContent = 'Chụp tiếp';
        sub.textContent = 'Tấm ' + (i + 1) + ' trên ' + shots.length;
        pose.textContent = 'Bấm chụp tấm tiếp theo';
      } else finish();
    });

    function finish() {
      $('#stripFoot').classList.add('on');
      shutter.classList.add('is-hidden');
      pose.textContent = 'Xong rồi, đẹp quá!';
      sub.textContent = 'Dải ảnh của hai đứa';
      FX.cannon('l'); FX.cannon('r'); Snd.sparkle();
      gsap.fromTo(strip, { rotation: 0 }, { keyframes: [{ rotation: -4, duration: .15 }, { rotation: 3, duration: .2 }, { rotation: 0, duration: .4, ease: 'elastic.out(1,.4)' }] });
      setTimeout(function () { show($('#boothDone')); show($('#wall')); }, 700);
    }

    // dải ảnh thật
    var row = $('#wallRow');
    CONFIG.dayAnh.forEach(function (d, k) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'wall__item';
      b.style.setProperty('--r', ([-2.5, 1.8, -1.2, 2.6, -2, 1.4][k % 6]) + 'deg');
      b.setAttribute('aria-label', d.cap + ', chạm để xem lớn');
      b.innerHTML = '<img src="' + d.src + '" alt="' + esc(d.cap) + '" loading="lazy" draggable="false">';
      b.addEventListener('click', function () { Lightbox.open(d.src, ''); });
      row.appendChild(b);
    });

    $('#boothNext').addEventListener('click', function () { openScene('gifts'); });

    // lưu dải ảnh thành file PNG
    $('#saveStrip').addEventListener('click', async function () {
      try {
        await Promise.all([document.fonts.load("56px Pacifico", CONFIG.ten), document.fonts.load("800 32px 'Baloo 2'", '10.12.2026')]);
        var loaded = await Promise.all(shots.map(function (s) {
          return new Promise(function (res, rej) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = rej; im.src = s.src; });
        }));
        var W = 640, pad = 40, fw = W - pad * 2, fh = Math.round(fw * 3 / 4), gap = 22, foot = 170;
        var H = pad + shots.length * fh + (shots.length - 1) * gap + foot;
        var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
        var g = cv.getContext('2d');
        g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, W, H);
        loaded.forEach(function (im, k) {
          var y = pad + k * (fh + gap), ir = im.width / im.height, fr = fw / fh, sx, sy, sw, sh;
          if (ir > fr) { sh = im.height; sw = sh * fr; sx = (im.width - sw) / 2; sy = 0; }
          else { sw = im.width; sh = sw / fr; sx = 0; sy = (im.height - sh) * 0.35; }
          g.drawImage(im, sx, sy, sw, sh, pad, y, fw, fh);
          g.lineWidth = 5; g.strokeStyle = '#3B1330'; g.strokeRect(pad, y, fw, fh);
        });
        g.textAlign = 'center';
        g.fillStyle = '#F2426E'; g.font = "56px Pacifico, cursive"; g.fillText(CONFIG.ten, W / 2, H - foot + 70);
        g.fillStyle = '#3B1330'; g.font = "800 32px 'Baloo 2', sans-serif"; g.fillText('10.12.2026', W / 2, H - foot + 124);
        g.lineWidth = 10; g.strokeStyle = '#3B1330'; g.strokeRect(0, 0, W, H);
        cv.toBlob(function (blob) {
          if (!blob) { toast('Chưa lưu được, hãy chụp màn hình dải ảnh nhé'); return; }
          var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'Diem-Anh-photobooth.png';
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
          toast('Đã lưu dải ảnh vào máy');
        }, 'image/png');
      } catch (e) { toast('Chưa lưu được, hãy chụp màn hình dải ảnh nhé'); }
    });
  }

  /* ------------------------------------------------------------------
     6. HỘP QUÀ
     ------------------------------------------------------------------ */
  function initGifts() {
    var data = CONFIG.quaTang, boxes = $('#boxes'), coupons = $('#coupons'), counter = $('#giftCount');
    var opened = 0, total = data.length;
    counter.textContent = '0/' + total;
    var rainSrcs = CONFIG.anhBongBay.map(function (d) { return d.src; });

    data.forEach(function (d, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'giftbox is-idle';
      b.setAttribute('aria-label', 'Hộp quà số ' + (i + 1) + ', chạm để mở');
      b.innerHTML = '<svg viewBox="0 0 120 134" aria-hidden="true">' +
        '<ellipse cx="60" cy="126" rx="44" ry="6" fill="rgba(59,19,48,.18)"/>' +
        '<rect x="16" y="58" width="88" height="64" rx="8" fill="' + d.body + '" stroke="#3B1330" stroke-width="5"/>' +
        '<rect x="50" y="58" width="20" height="64" fill="' + d.rib + '" stroke="#3B1330" stroke-width="5"/>' +
        '<g class="lid"><rect x="8" y="40" width="104" height="26" rx="8" fill="' + d.lid + '" stroke="#3B1330" stroke-width="5"/>' +
        '<rect x="50" y="40" width="20" height="26" fill="' + d.rib + '" stroke="#3B1330" stroke-width="5"/>' +
        '<path d="M60 40C44 14 20 24 36 38c8 6 18 4 24 2z" fill="' + d.rib + '" stroke="#3B1330" stroke-width="5" stroke-linejoin="round"/>' +
        '<path d="M60 40c16-26 40-16 24-2-8 6-18 4-24 2z" fill="' + d.rib + '" stroke="#3B1330" stroke-width="5" stroke-linejoin="round"/>' +
        '<circle cx="60" cy="40" r="7" fill="' + d.rib + '" stroke="#3B1330" stroke-width="5"/></g></svg>';
      b.addEventListener('click', function () { open(b, d, i); });
      boxes.appendChild(b);
      var li = document.createElement('li'); li.className = 'coupon coupon--empty'; li.textContent = '?'; coupons.appendChild(li);
    });

    function open(b, d, i) {
      if (b.classList.contains('is-open')) return;
      Snd.init(); b.classList.remove('is-idle'); b.classList.add('is-open');
      var c = center(b), lid = $('.lid', b), svg = $('svg', b);
      gsap.fromTo(svg, { rotation: 0 }, {
        keyframes: [{ rotation: -9, duration: .07 }, { rotation: 9, duration: .09 }, { rotation: -7, duration: .09 }, { rotation: 5, duration: .08 }, { rotation: 0, duration: .1 }],
        transformOrigin: '50% 100%',
        onComplete: function () {
          Snd.pop(); setTimeout(Snd.sparkle, 120);
          gsap.to(lid, { y: -34, x: 22, rotation: 22, duration: .6, ease: 'back.out(2)', transformOrigin: '0% 100%' });
          effect(d.hieuUng, c);
          fillCoupon(d, i);
        }
      });
    }
    function effect(kind, c) {
      FX.confetti(c.x, c.y - 10, { count: 60, spread: 140, angle: 270, power: 1.1 });
      if (kind === 'tim') { FX.shower(2600); FX.hearts(c.x, c.y - 20, 14); }
      else if (kind === 'timno') { FX.heartFormation(c.x, c.y - 20); setTimeout(function () { FX.heartFormation(FX.viewport().w / 2, FX.viewport().h * .35, { k: 15, colors: ['#F2426E', '#FF8FB1', '#FFD66B', '#8FD3FF'] }); }, 350); }
      else { photoRain(rainSrcs, 14); }
    }
    function fillCoupon(d, i) {
      var li = $$('.coupon', coupons)[opened]; opened++;
      li.className = 'coupon'; li.style.setProperty('--cc', d.cc);
      li.innerHTML = '<h3>' + esc(d.tieuDe) + '</h3><p>' + esc(d.noiDung) + '</p>';
      li.classList.remove('pop-in'); void li.offsetWidth; li.classList.add('pop-in');
      counter.textContent = opened + '/' + total;
      if (opened === total) setTimeout(function () { FX.cannon('l'); FX.cannon('r'); show($('#giftsNext')); }, 1100);
    }
    $('#giftsNext').addEventListener('click', function () { openScene('letter'); });
  }

  /* ------------------------------------------------------------------
     7. TẤM THIỆP
     ------------------------------------------------------------------ */
  // mặt hôn vẽ bằng SVG (không phụ thuộc font emoji của máy)
  var KISS = '<svg class="emo" viewBox="0 0 64 64" role="img" aria-label="mặt hôn" fill="none" stroke="#3B1330" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="32" cy="32" r="27" fill="#FFD66B"/>' +
    '<path d="M14 25q5-5 10 0" fill="none"/>' +
    '<circle cx="42" cy="25" r="2.6" fill="#3B1330" stroke="none"/>' +
    '<ellipse cx="17" cy="38" rx="4.5" ry="3" fill="#FF8FB1" stroke="none" opacity=".8"/>' +
    '<ellipse cx="47" cy="38" rx="4.5" ry="3" fill="#FF8FB1" stroke="none" opacity=".8"/>' +
    '<path d="M28 39c-3 0-3 7 0 7 2 0 3-1 3-3.5S30 39 28 39z" fill="#F2426E"/>' +
    '<path d="M31 43h5" /></svg>';

  function initLetter() {
    var L = window.LOI_NHAN || {};
    var card = $('#card'), body = $('#cardBody'), to = $('#cardTo'), sign = $('#cardSign'), photo = $('#cardPhoto'),
        env = $('#env'), flap = $('#flap'), seal = $('#seal'), sub = $('#letterSub');
    photo.src = CONFIG.anhThiep;
    to.textContent = L.loiMo || ('Gửi ' + CONFIG.ten + ',');
    var paras = (L.noiDung || []).filter(function (x) { return x && String(x).trim(); }).map(function (x) { return String(x).normalize('NFC'); });
    if (!paras.length) paras = ['Tấm thiệp này đang chờ lời nhắn riêng của người gửi.'];
    var skip = false, opened = false;

    // tờ giấy ló ra từ phong bì
    var paper = document.createElement('div'); paper.className = 'env__paper'; env.insertBefore(paper, $('.env__front', env));

    async function typeAll() {
      body.innerHTML = '';
      for (var k = 0; k < paras.length; k++) {
        var p = document.createElement('p'); body.appendChild(p);
        var chars = Array.from(paras[k]);
        if (skip) { p.textContent = paras[k]; continue; }
        p.classList.add('caret');
        for (var j = 1; j <= chars.length && !skip; j++) {
          p.textContent = chars.slice(0, j).join('');
          await new Promise(function (r) { setTimeout(r, RM ? 1 : 30); });
        }
        p.textContent = paras[k]; p.classList.remove('caret');
        var r = p.getBoundingClientRect();
        if (r.bottom > window.innerHeight - 40) window.scrollBy({ top: r.bottom - window.innerHeight + 120, behavior: RM ? 'auto' : 'smooth' });
        if (!skip) await wait(280);
      }
      if (L.bieuTuong === 'hon' && body.lastElementChild) {
        body.lastElementChild.insertAdjacentHTML('beforeend', KISS);
        var em = body.lastElementChild.querySelector('.emo');
        if (em) gsap.fromTo(em, { scale: 0, rotation: -30 }, { scale: 1, rotation: 0, duration: .7, ease: 'elastic.out(1,.45)' });
      }
      sign.textContent = L.kyTen || '';
      finish();
    }
    card.addEventListener('click', function () { skip = true; });

    function finish() {
      sub.textContent = 'Chúc Diễm Anh tuổi 19 thật rực rỡ';
      show($('#finale'));
      FX.cannon('l'); FX.cannon('r'); Snd.sparkle();
      var v = FX.viewport(); FX.heartFormation(v.w / 2, v.h * .4, { k: 16 });
      setTimeout(function () { FX.rocket(v.w * .3, v.h * .3, { add: false }); FX.rocket(v.w * .7, v.h * .28, { add: false }); }, 500);
    }

    seal.addEventListener('click', function () {
      if (opened) return; opened = true; Snd.init();
      Snd.pop();
      var tl = gsap.timeline();
      tl.to(seal, { scale: 1.5, opacity: 0, duration: .3, ease: 'power2.out' })
        .to(flap, { rotationX: 180, transformPerspective: 800, transformOrigin: '50% 0%', duration: .8, ease: 'power2.inOut' }, 0.15)
        .set(flap, { zIndex: 1 }, 0.55)
        .to(paper, { yPercent: -62, duration: .7, ease: 'power3.out' }, 0.8)
        .add(function () { Snd.whoosh(); FX.sparkle(center(env).x, center(env).y); }, 0.85)
        .to(env, { y: 40, scale: .86, opacity: 0, duration: .55, ease: 'power2.in' }, 1.5)
        .add(function () {
          env.style.display = 'none';
          card.classList.add('on');
          sub.textContent = 'Lời nhắn dành riêng cho ' + CONFIG.ten;
          gsap.fromTo(card, { opacity: 0, y: 50, scale: .9, rotation: -2 }, { opacity: 1, y: 0, scale: 1, rotation: 0, duration: .9, ease: 'back.out(1.5)' });
          FX.confetti(center(card).x, center(card).y, { count: 70, power: 1 });
          Snd.sparkle();
          setTimeout(typeAll, 700);
        }, 2.0);
    });

    $('#boom').addEventListener('click', function () {
      Snd.init(); var v = FX.viewport();
      [[.5, .24, 0], [.2, .34, 250], [.8, .3, 500], [.35, .2, 800], [.65, .22, 1050]].forEach(function (s) {
        setTimeout(function () { FX.rocket(v.w * s[0], v.h * s[1], { add: false }); }, s[2]);
      });
      setTimeout(function () { FX.rocket(v.w * .5, v.h * .3, { heart: true, color: '#F2426E', add: false }); FX.cannon('l'); FX.cannon('r'); }, 1500);
    });
    $('#again').addEventListener('click', function () { Snd.init(); BGM.hb(Snd.melody() * 1000); toast('Chúc mừng sinh nhật!'); });
    $('#restart').addEventListener('click', function () { window.scrollTo(0, 0); location.reload(); });
  }

  /* ------------------------------------------------------------------
     ẢNH PHÓNG TO
     ------------------------------------------------------------------ */
  var Lightbox = (function () {
    var box = $('#lightbox'), img = $('#lbImg'), cap = $('#lbCap'), btn = $('#lbClose'), lastFocus = null;
    function open(src, caption) {
      lastFocus = document.activeElement;
      img.src = src; img.alt = caption || ''; cap.textContent = caption || '';
      box.hidden = false; btn.focus({ preventScroll: true });
      Snd.init(); Snd.sparkle();
    }
    function close() { box.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); }
    btn.addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
    return { open: open, close: close };
  })();

  /* ------------------------------------------------------------------
     BẤT NGỜ ẨN
     ------------------------------------------------------------------ */
  function initEggs() {
    // 1) bấm vào số 19 năm lần liên tiếp: mưa ảnh
    var age = $('#age'), n = 0, timer;
    age.addEventListener('click', function () {
      Snd.init(); n++; clearTimeout(timer); timer = setTimeout(function () { n = 0; }, 3500);
      var c = center(age); FX.hearts(c.x, c.y, 4); Snd.note(['C5', 'E5', 'G5', 'A5', 'C5'][n - 1] || 'C5', 0.18);
      gsap.fromTo(age, { scale: 1 }, { keyframes: [{ scale: 1.25, duration: .1 }, { scale: 1, duration: .4, ease: 'elastic.out(1,.4)' }] });
      if (n >= 5) {
        n = 0; toast('Mưa ảnh bí mật!');
        var all = CONFIG.anhBongBay.concat(CONFIG.anhVuot).map(function (d) { return d.src; });
        photoRain(all, 22); FX.shower(3000); Snd.sparkle();
      }
    });
    // 2) chạm vào chỗ trống: vài trái tim nhỏ
    document.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button,a,.dcard,.polaroid,.lightbox,.card,.deck')) return;
      FX.hearts(e.clientX, e.clientY, 4);
    });
    // 3) di chuột: vệt lấp lánh
    if (window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches && !RM) {
      var lastT = 0;
      document.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var now = performance.now(); if (now - lastT < 55) return; lastT = now; FX.sparkle(e.clientX, e.clientY);
      });
    }
    // 4) lắc điện thoại: pháo giấy
    var lastShake = 0;
    window.addEventListener('devicemotion', function (e) {
      var a = e.accelerationIncludingGravity; if (!a) return;
      var m = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0);
      var now = Date.now();
      if (m > 38 && now - lastShake > 2200 && unlocked.cake) { lastShake = now; FX.cannon('l'); FX.cannon('r'); Snd.sparkle(); toast('Lắc mạnh ghê!'); }
    });
    // 5) gõ tên trên bàn phím
    var buf = '';
    document.addEventListener('keydown', function (e) {
      if (e.key.length !== 1) return;
      buf = (buf + e.key.toLowerCase()).slice(-12);
      if (/diemanh$/.test(buf) || /yeuem$/.test(buf)) {
        buf = ''; var v = FX.viewport(); FX.heartFormation(v.w / 2, v.h * .42, { k: 16 }); FX.shower(2000); toast(CONFIG.ten + '!');
      }
    });
  }

  /* ------------------------------------------------------------------
     TẢI TRƯỚC ẢNH
     ------------------------------------------------------------------ */
  function preload() {
    var list = [].concat(CONFIG.anhBongBay, CONFIG.anhVuot, CONFIG.anhPhotobooth, CONFIG.dayAnh).map(function (d) { return d.src; });
    list.push(CONFIG.anhThiep);
    var i = 0;
    (function next() {
      if (i >= list.length) return;
      var im = new Image(); im.decoding = 'async'; im.src = list[i++];
      setTimeout(next, 70);
    })();
  }

  /* ------------------------------------------------------------------
     LƯU VÀO MÀN HÌNH (cài thành web app)
     ------------------------------------------------------------------ */
  function initInstall() {
    var btn = $('#install'), sheet = $('#installSheet'), steps = $('#sheetSteps'), deferred = null;
    var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    if (!btn || standalone) return;
    var ua = navigator.userAgent, ios = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    var SHARE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4"/><path d="M8 7.5 12 4l4 3.5"/><path d="M6 11H5a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1h-1"/></svg>';
    var DOTS = '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
    var STEPS = ios
      ? ['Chạm nút Chia sẻ ' + SHARE + ' ở thanh dưới của Safari', 'Kéo xuống và chọn "Thêm vào Màn hình chính"', 'Chạm "Thêm" ở góc trên bên phải']
      : ['Chạm nút menu ' + DOTS + ' ở góc trên của trình duyệt', 'Chọn "Thêm vào màn hình chính" hoặc "Cài đặt ứng dụng"', 'Chạm "Cài đặt" hoặc "Thêm"'];
    steps.innerHTML = STEPS.map(function (s, i) { return '<li><i>' + (i + 1) + '</i><span>' + s + '</span></li>'; }).join('');

    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
    window.addEventListener('appinstalled', function () { btn.hidden = true; toast('Đã lưu vào màn hình!'); });

    function close() { sheet.hidden = true; }
    $$('[data-close]', sheet).forEach(function (el) { el.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) close(); });
    btn.addEventListener('click', function () {
      Snd.init(); Snd.pop();
      if (deferred) {
        var d = deferred; deferred = null;
        d.prompt();
        d.userChoice.then(function (r) { if (r && r.outcome === 'accepted') btn.hidden = true; }).catch(function () {});
      } else {
        sheet.hidden = false;
      }
    });
    btn.hidden = false;
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
    }
  }

  /* ------------------------------------------------------------------
     KHỞI TẠO
     ------------------------------------------------------------------ */
  function init() {
    buildDeco(); buildHud(); initCountdown();
    initGate(); initCake(); initBalloons(); initDeck(); initBooth(); initGifts(); initLetter(); initEggs(); initInstall();
    watchCurrent();
    BGM.prepare();

    var mute = $('#mute');
    mute.addEventListener('click', function () {
      var m = !Snd.isMuted(); Snd.setMuted(m); BGM.setMuted(m);
      mute.setAttribute('aria-pressed', m ? 'true' : 'false');
      mute.setAttribute('aria-label', m ? 'Bật âm thanh' : 'Tắt âm thanh');
    });
    if (document.readyState === 'complete') preload(); else window.addEventListener('load', preload);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
