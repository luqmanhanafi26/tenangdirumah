/* =====================================================================
   api-data.js — Klien API & Lapisan Data Instan (standar gas-scale-turbo2)
   POST text/plain (bebas preflight CORS) · SWR 30 dtk · Dedupe · Batcher ≤10 ·
   _sesudah (1 panggilan tulis+baca) · F5 0ms dari sessionStorage · Prefetch niat
   ===================================================================== */
(function (global) {
  'use strict';
  const CFG = global.CONFIG || {};
  const BACA = {};
  'publik.config auth.boot ibu.dashboard belajar.harian bekal.katalog laporan.mingguan admin.dashboard admin.lisensi crm.list ai.list ai.katalog sop.bukaPin'
    .split(/\s+/).forEach(a => { if (a) BACA[a] = 1; });

  function debounce(fn, ms) {
    let t;
    return function () { const a = arguments, s = this; clearTimeout(t); t = setTimeout(() => fn.apply(s, a), ms); };
  }
  function hashData(d) {
    const s = JSON.stringify(d || '');
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return h;
  }
  function jeda(ms) { return new Promise(ok => setTimeout(ok, ms)); }

  class ApiError extends Error {
    constructor(code, message) {
      super(message || 'Terjadi kesalahan.');
      this.code = code || 'SERVER';
    }
  }

  const Muat = {
    n: 0,
    mulai() { this.n++; const b = document.getElementById('bilahMuat'); if (b) b.classList.add('aktif'); },
    selesai() { this.n = Math.max(0, this.n - 1); if (!this.n) { const b = document.getElementById('bilahMuat'); if (b) b.classList.remove('aktif'); } }
  };

  const Sesi = {
    uid: 'anon',
    me: null,
    boot: null,
    muat() {
      try {
        const t = sessionStorage.getItem('tdr_token') || '';
        const m = JSON.parse(sessionStorage.getItem('tdr_me') || 'null');
        const b = JSON.parse(sessionStorage.getItem('tdr_boot') || 'null');
        if (t && m) { API.token = t; this.me = m; this.uid = m.id || 'anon'; this.boot = b; }
      } catch (e) { }
    },
    simpan(token, me) {
      API.token = token; this.me = me; this.uid = (me && me.id) || 'anon';
      try { sessionStorage.setItem('tdr_token', token); sessionStorage.setItem('tdr_me', JSON.stringify(me)); } catch (e) { }
    },
    simpanToken(token) {
      API.token = token;
      try { sessionStorage.setItem('tdr_token', token); } catch (e) { }
    },
    terapkanBoot(b) {
      this.boot = b;
      if (b && b.me) { this.me = b.me; this.uid = b.me.id || 'anon'; }
      try {
        sessionStorage.setItem('tdr_boot', JSON.stringify(b));
        if (b && b.me) sessionStorage.setItem('tdr_me', JSON.stringify(b.me));
      } catch (e) { }
    },
    hapus() {
      API.token = ''; this.me = null; this.boot = null;
      Data.hapusSemua();
      this.uid = 'anon';
      try { ['tdr_token', 'tdr_me', 'tdr_boot'].forEach(k => sessionStorage.removeItem(k)); } catch (e) { }
    },
    berakhir(msg) {
      this.hapus();
      if (global.UI) UI.toast(msg || 'Sesi berakhir. Silakan masuk kembali.', 'warn');
      location.hash = '#/';
    }
  };

  const API = {
    token: '',
    lastMs: 0,
    versiServer: '',
    pakaiMock() { return !!CFG.USE_MOCK || !CFG.GAS_API_URL || !String(CFG.GAS_API_URL).includes('/exec'); },
    async panggil(action, payload, o) {
      o = o || {};
      const req = { action, token: this.token, payload: Object.assign({}, payload || {}) };
      if (o.sesudah) req.payload._sesudah = o.sesudah;
      if (!o.diam) Muat.mulai();
      try {
        const res = this.pakaiMock()
          ? await global.DemoEngine.handle(req)
          : await this._kirim(req, o, 0);
        if (!o.diam) Muat.selesai();
        if (res.tokenBaru) Sesi.simpanToken(res.tokenBaru);
        if (res.ms != null) this.lastMs = res.ms;
        if (res.v) this.versiServer = res.v;
        if (res.nq > 0 && !this.pakaiMock()) kurasNotif();
        if (!res.ok && !res.success) {
          const er = res.error || { code: res.code || 'SERVER', message: res.message };
          if (er.code === 'AUTH_REQUIRED' && action !== 'auth.login') Sesi.berakhir(er.message);
          throw new ApiError(er.code, er.message || res.message);
        }
        if (!BACA[action] && action !== 'batch') Data.setelahTulis(o.sesudah, res.sesudah);
        return o.lengkap ? res : res.data;
      } catch (err) {
        if (!o.diam) Muat.selesai();
        throw err instanceof ApiError ? err : new ApiError('JARINGAN', (err && err.message) || 'Tidak dapat terhubung ke server.');
      }
    },
    // Adaptor khusus AiSetup ({ success, data, message })
    async callAi(action, payload, o) {
      try {
        const r = await this.panggil(action, payload, Object.assign({ lengkap: true }, o || {}));
        return { success: true, data: r.data, message: r.message || '' };
      } catch (e) {
        return { success: false, data: null, message: e.message || 'Gagal.' };
      }
    },
    _kirim(req, o, coba) {
      const ctrl = global.AbortController ? new AbortController() : null;
      const batas = setTimeout(() => { if (ctrl) ctrl.abort(); }, o.batasMs || 45000);
      const bolehUlang = !!BACA[req.action] || req.action === 'batch';
      return fetch(CFG.GAS_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // WAJIB text/plain agar bebas CORS preflight
        body: JSON.stringify(req),
        redirect: 'follow',
        signal: ctrl ? ctrl.signal : undefined
      }).then(r => { clearTimeout(batas); if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
        .then(t => { try { return JSON.parse(t); } catch (e) { throw new Error('Respons server bukan JSON. Periksa URL /exec dan akses Anyone.'); } })
        .then(res => {
          if (!res.ok && res.error && res.error.code === 'SERVER_BUSY' && coba < 2) {
            return jeda(700 * (coba + 1)).then(() => this._kirim(req, o, coba + 1));
          }
          return res;
        }, err => {
          clearTimeout(batas);
          if (bolehUlang && coba < 2) return jeda(600 * (coba + 1)).then(() => this._kirim(req, o, coba + 1));
          throw new ApiError('JARINGAN', err && err.name === 'AbortError' ? 'Server tidak merespons (batas waktu).' : 'Koneksi ke server terputus.');
        });
    },
    hangatkan(lingkup) {
      if (this.pakaiMock()) return;
      try {
        const k = 'warm_' + lingkup, t = +sessionStorage.getItem(k) || 0;
        if (Date.now() - t < 240000) return;
        sessionStorage.setItem(k, Date.now());
        fetch(CFG.GAS_API_URL + '?w=' + encodeURIComponent(lingkup), { mode: 'no-cors' }).catch(() => { });
      } catch (e) { }
    }
  };

  const kurasNotif = debounce(() => { API.panggil('notif.kuras', {}, { diam: true }).catch(() => { }); }, 600);

  const Data = {
    c: {}, inflight: {}, epoch: 0, dipakai: {}, antre: null, SEGAR: 30000,
    kunci(a, p) { return a + '|' + JSON.stringify(p || {}); },
    ambil(a, p, o) {
      o = o || {};
      const k = this.kunci(a, p), e = this.c[k], segar = o.ttl == null ? this.SEGAR : o.ttl;
      this.dipakai[k] = 1;
      if (e && !o.paksa && !e.tulis) {
        if (e.basi || Date.now() - e.t > segar) this._jaringan(a, p, k, true);
        return Promise.resolve(e.d);
      }
      return this._jaringan(a, p, k, false);
    },
    _jaringan(a, p, k, latar) {
      const ep = this.epoch;
      if (this.inflight[k]) return this.inflight[k];
      const pr = this._antre(a, p, latar).then(d => {
        delete this.inflight[k];
        if (ep !== this.epoch && latar) return d;
        const lama = this.c[k], h = hashData(d);
        this.c[k] = { d, t: Date.now(), h };
        this.simpanSesi();
        if (latar && lama && lama.h !== h && this.dipakai[k] && global.Router) global.Router.segarkanDiam();
        return d;
      }, er => {
        delete this.inflight[k];
        if (latar) return null;
        throw er;
      });
      this.inflight[k] = pr;
      return pr;
    },
    _antre(a, p, diam) {
      return new Promise((ok, gagal) => {
        if (!this.antre) { this.antre = []; setTimeout(() => this._kirimAntre(), 0); }
        this.antre.push({ a, p, ok, gagal, diam });
      });
    },
    _kirimAntre() {
      const q = this.antre; this.antre = null;
      while (q && q.length) {
        const paket = q.splice(0, 10);
        if (paket.length === 1) {
          const j = paket[0];
          API.panggil(j.a, j.p, { diam: j.diam }).then(j.ok, j.gagal);
          continue;
        }
        API.panggil('batch', { calls: paket.map(j => ({ action: j.a, payload: j.p })) }, { diam: paket.every(j => j.diam) })
          .then(hasil => {
            paket.forEach((j, i) => {
              const r = hasil[i] || {};
              if (r.tokenBaru) Sesi.simpanToken(r.tokenBaru);
              if (r.ok || r.success) j.ok(r.data);
              else j.gagal(new ApiError((r.error || {}).code, (r.error || {}).message || r.message));
            });
          }, er => paket.forEach(j => j.gagal(er)));
      }
    },
    setelahTulis(minta, hasil) {
      this.epoch++;
      Object.keys(this.c).forEach(k => { this.c[k].basi = true; this.c[k].tulis = true; });
      (hasil || []).forEach((r, i) => {
        const q = minta && minta[i];
        if (r && (r.ok || r.success) && q) this.c[this.kunci(q[0], q[1])] = { d: r.data, t: Date.now(), h: hashData(r.data) };
      });
      this.simpanSesi();
    },
    hapusSemua() {
      this.c = {}; this.inflight = {}; this.epoch++;
      try { sessionStorage.removeItem('swr_' + Sesi.uid); } catch (e) { }
    },
    prefetch(daftar, segera) {
      const f = () => (daftar || []).forEach(x => {
        const k = this.kunci(x[0], x[1]);
        if (!this.c[k] && !this.inflight[k]) this._jaringan(x[0], x[1] || {}, k, true);
      });
      if (segera) f();
      else if (global.requestIdleCallback) requestIdleCallback(f, { timeout: 2200 });
      else setTimeout(f, 700);
    },
    simpanSesi: debounce(function () {
      try {
        const o = {};
        Object.keys(Data.c).sort((a, b) => Data.c[b].t - Data.c[a].t).slice(0, 30).forEach(k => { o[k] = Data.c[k]; });
        sessionStorage.setItem('swr_' + Sesi.uid, JSON.stringify(o));
      } catch (e) { }
    }, 800),
    pulihkanSesi() {
      try {
        const o = JSON.parse(sessionStorage.getItem('swr_' + Sesi.uid) || '{}');
        Object.keys(o).forEach(k => { o[k].basi = true; Data.c[k] = o[k]; });
      } catch (e) { }
    }
  };

  global.debounce = debounce;
  global.hashData = hashData;
  global.ApiError = ApiError;
  global.Sesi = Sesi;
  global.API = API;
  global.Data = Data;
  global.Q = (a, p, o) => Data.ambil(a, p, o);
  global.T = (a, p, o) => API.panggil(a, p, o);
})(window);
