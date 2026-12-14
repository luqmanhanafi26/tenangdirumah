/* =====================================================================
   app.js — Router Instan, Shell 3-Kolom / Bottom-Nav, Prefetch Niat,
   Evening Dim Mode, PWA Install Prompt & F5 0-ms Restore (gas-scale-turbo2)
   ===================================================================== */
(function (global) {
  'use strict';

  // Toast & Modal global
  const UI = {
    toast(msg, tipe) {
      const box = document.getElementById('toastBox');
      if (!box) return;
      const d = document.createElement('div');
      d.className = 'toast ' + (tipe || 'info');
      d.textContent = msg;
      box.appendChild(d);
      setTimeout(() => d.remove(), 3600);
    },
    modal({ judul, isi }) {
      const ov = document.createElement('div');
      ov.className = 'overlay';
      ov.innerHTML = `<div class="modal" role="dialog" aria-modal="true">
        <div class="between"><h3>${judul}</h3><button class="btn sm ghost" data-tutup aria-label="Tutup">${ic('x', 'sm')}</button></div>
        <div>${isi}</div>
      </div>`;
      document.body.appendChild(ov);
      const tutup = () => ov.remove();
      ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-tutup]')) tutup(); });
      return { el: ov, tutup };
    }
  };
  global.UI = UI;

  // Evening Dim Mode (ramah mata malam hari)
  const Tema = {
    init() {
      const simpan = localStorage.getItem('tdr_tema');
      const jam = new Date().getHours();
      const gelap = simpan ? simpan === 'dark' : (jam >= 21 || jam < 5);
      this.terapkan(gelap);
    },
    terapkan(gelap) {
      document.documentElement.dataset.theme = gelap ? 'dark' : 'light';
      localStorage.setItem('tdr_tema', gelap ? 'dark' : 'light');
    },
    toggle() {
      const skrg = document.documentElement.dataset.theme === 'dark';
      this.terapkan(!skrg);
      UI.toast(!skrg ? 'Mode Malam Ramah Tidur aktif' : 'Mode Hangat Siang aktif', 'info');
    }
  };
  global.Tema = Tema;

  // PWA Install Prompt
  let _deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); _deferredPrompt = e;
    const b = document.getElementById('btnInstallPwa');
    if (b) b.hidden = false;
  });

  // Definisi Rute & Prefetch Deklaratif (gas-scale-turbo2 §4.4)
  const HALAMAN = {
    '':        { publik: true,  muat: () => [['publik.config', {}]], render: c => HalamanPublik.renderLanding(c) },
    'sop':     { publik: true,  muat: () => [], render: c => HalamanPublik.renderSopPin(c) },
    'malam':   { shell: 'ibu',  muat: () => [['ibu.dashboard', {}]], render: c => HalamanIbu.renderMalam(c) },
    'belajar': { shell: 'ibu',  muat: () => [['belajar.harian', { kelompokUsia: 'SD_AWAL', indeks: 0 }]], render: c => HalamanIbu.renderBelajar(c) },
    'bekal':   { shell: 'ibu',  muat: () => [['bekal.katalog', {}]], render: c => HalamanIbu.renderBekal(c) },
    'rumah':   { shell: 'ibu',  muat: () => [['ibu.dashboard', {}], ['laporan.mingguan', {}]], render: c => HalamanIbu.renderRumah(c) },
    'admin':   { shell: 'admin', admin: true, muat: q => q.tab === 'lisensi' ? [['admin.lisensi', { status: 'SEMUA' }]] : q.tab === 'crm' ? [['crm.list', {}]] : [['admin.dashboard', {}]], render: c => HalamanAdmin.renderAdmin(c) }
  };

  function parseHash() {
    const raw = (location.hash || '#/').replace(/^#\/?/, '');
    const [path, qs] = raw.split('?');
    const q = {};
    if (qs) new URLSearchParams(qs).forEach((v, k) => { q[k] = v; });
    return { id: path || '', q };
  }

  let _shellAktif = null;
  function pasangShell(tipe, idAktif, q) {
    const root = document.getElementById('appRoot');
    if (!tipe) {
      if (_shellAktif !== null) { root.innerHTML = '<div id="isiHal"></div>'; _shellAktif = null; }
      return document.getElementById('isiHal');
    }
    if (_shellAktif !== tipe) {
      _shellAktif = tipe;
      const isAdmin = tipe === 'admin';
      const menu = isAdmin ? [
        ['#/admin', 'chart', 'Ringkasan Bisnis', ''],
        ['#/admin?tab=lisensi', 'key', 'Stok Lisensi', 'lisensi'],
        ['#/admin?tab=crm', 'users', 'WA CRM & Blast', 'crm'],
        ['#/admin?tab=ai', 'sparkles', 'Penyedia AI', 'ai'],
        ['#/admin?tab=migrasi', 'database', 'Migrasi Database', 'migrasi']
      ] : [
        ['#/malam', 'moon', 'Malam Ini', 'malam'],
        ['#/belajar', 'book', 'Belajar 10m', 'belajar'],
        ['#/bekal', 'utensils', 'Dapur Subuh', 'bekal'],
        ['#/rumah', 'clipboard', 'Rumah & Laporan', 'rumah']
      ];

      root.innerHTML = `
      <div class="app-shell">
        <aside class="sidebar ${isAdmin ? 'admin' : ''}">
          <div>
            <a href="#/" class="brand"><span class="brand-ic">${ic('home')}</span><span>TenangDiRumah<small style="display:block;font-size:11px;opacity:.7">${isAdmin ? 'Panel Owner' : 'Keluarga Tenang'}</small></span></a>
            <nav class="nav-list">
              ${menu.map(([href, ik, lbl, key]) => `<a class="nav-item" href="${href}" data-nav="${key}">${ic(ik)} <span>${lbl}</span></a>`).join('')}
            </nav>
          </div>
          <div class="stack-sm">
            <button class="btn sm ghost full" id="btnInstallPwa" hidden>${ic('download', 'sm')} Pasang di HP</button>
            <button class="btn sm ghost full" id="btnTemaSide">${ic('moon', 'sm')} Mode Malam</button>
            <button class="btn sm danger-soft full" id="btnKeluar">${ic('logout', 'sm')} Keluar</button>
          </div>
        </aside>
        <div class="app-main">
          <header class="app-top no-print">
            <span class="small muted">${API.pakaiMock() ? 'Mode Demo Lokal' : 'Tersambung GAS Live'}</span>
            <div class="row">
              <button class="btn sm ghost" id="btnSegarTop" title="Segarkan data">${ic('refresh', 'sm')}</button>
              <button class="btn sm ghost" id="btnTemaTop" title="Ganti tema">${ic('moon', 'sm')}</button>
              ${Sesi.me && Sesi.me.role === 'ADMIN' ? `<a class="btn sm outline" href="${isAdmin ? '#/malam' : '#/admin'}">${isAdmin ? 'Lihat Mode Ibu' : 'Panel Owner'}</a>` : ''}
            </div>
          </header>
          <main class="app-body" id="isiHal"></main>
        </div>
        <nav class="bottom-nav no-print">
          ${menu.slice(0, 4).map(([href, ik, lbl, key]) => `<a href="${href}" data-nav="${key}">${ic(ik)}<span>${lbl}</span></a>`).join('')}
        </nav>
      </div>`;

      root.querySelector('#btnTemaSide').onclick = () => Tema.toggle();
      root.querySelector('#btnTemaTop').onclick = () => Tema.toggle();
      root.querySelector('#btnSegarTop').onclick = () => { Data.hapusSemua(); Router.muatUlang(); UI.toast('Data disegarkan.', 'info'); };
      root.querySelector('#btnKeluar').onclick = () => { Sesi.hapus(); location.hash = '#/'; UI.toast('Anda telah keluar.', 'info'); };
      const bInst = root.querySelector('#btnInstallPwa');
      if (bInst) {
        if (_deferredPrompt) bInst.hidden = false;
        bInst.onclick = async () => { if (_deferredPrompt) { _deferredPrompt.prompt(); _deferredPrompt = null; bInst.hidden = true; } };
      }
    }

    const activeKey = tipe === 'admin' ? (q.tab || '') : idAktif;
    root.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === activeKey));
    return document.getElementById('isiHal');
  }

  let _seq = 0;
  const Router = {
    tampilkan(diam) {
      const { id, q } = parseHash();
      const def = HALAMAN[id] || HALAMAN[''];
      if (!def.publik && !Sesi.me) { location.hash = '#/'; return; }
      if (def.admin && (!Sesi.me || Sesi.me.role !== 'ADMIN')) { location.hash = '#/malam'; return; }

      const wadah = pasangShell(def.shell || null, id, q);
      const seq = ++_seq;
      const el = document.createElement('div');
      const ctx = { el, q, basi: () => seq !== _seq };

      // Skeleton tertunda 90ms: bila data dari cache SWR, 0 kedip!
      let skelTimer = null;
      if (!diam) {
        skelTimer = setTimeout(() => {
          if (seq === _seq && wadah) wadah.innerHTML = '<div class="stack"><div class="skel" style="height:44px;width:45%"></div><div class="skel" style="height:160px"></div><div class="skel" style="height:120px"></div></div>';
        }, 90);
      } else if (wadah) {
        wadah.classList.add('memuat-ulang');
      }

      Promise.resolve(def.render(ctx)).then(() => {
        clearTimeout(skelTimer);
        if (seq !== _seq || !wadah) return;
        wadah.classList.remove('memuat-ulang');
        wadah.innerHTML = '';
        wadah.appendChild(el);
      }).catch(err => {
        clearTimeout(skelTimer);
        if (seq !== _seq || !wadah) return;
        wadah.classList.remove('memuat-ulang');
        wadah.innerHTML = `<div class="card stack-sm"><h3>Gagal Memuat Halaman</h3><p class="muted">${err.message}</p><button class="btn primary" onclick="Router.muatUlang()">Coba Lagi</button></div>`;
      });
    },
    muatUlang() { this.tampilkan(true); },
    segarkanDiam: debounce(function () { Router.tampilkan(true); }, 140)
  };
  global.Router = Router;

  // Prefetch Niat (kursor masuk / jari sentuh menu → ambil data sebelum klik!)
  const niatTerakhir = {};
  ['mouseover', 'touchstart', 'focusin'].forEach(ev => {
    document.addEventListener(ev, e => {
      const a = e.target.closest && e.target.closest('a[href^="#/"]');
      if (!a) return;
      const href = a.getAttribute('href').slice(2);
      const [id, qs] = href.split('?');
      const d = HALAMAN[id];
      if (!d || !d.muat || Date.now() - (niatTerakhir[href] || 0) < 30000) return;
      niatTerakhir[href] = Date.now();
      const q = {}; if (qs) new URLSearchParams(qs).forEach((v, k) => { q[k] = v; });
      Data.prefetch(d.muat(q), true);
    }, { passive: true });
  });

  // Boot Aplikasi (F5 0-ms dari sessionStorage + hangatkan GAS + SW PWA)
  function boot() {
    Tema.init();
    Sesi.muat();
    API.hangatkan('boot');
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => { });
    }
    if (Sesi.me && Sesi.boot) {
      Data.pulihkanSesi();
      Router.tampilkan(); // 0 ms menunggu!
      API.panggil('auth.boot', {}, { diam: true }).then(b => {
        if (hashData(b) !== hashData(Sesi.boot)) Sesi.terapkanBoot(b);
      }).catch(() => { });
      // Prefetch menu idle
      if (Sesi.me.role === 'IBU') Data.prefetch([['ibu.dashboard', {}], ['bekal.katalog', {}], ['laporan.mingguan', {}]]);
    } else {
      Router.tampilkan();
    }
    window.addEventListener('hashchange', () => Router.tampilkan());
  }

  document.addEventListener('DOMContentLoaded', boot);
})(window);
