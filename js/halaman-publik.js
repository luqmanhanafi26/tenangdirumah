/* =====================================================================
   halaman-publik.js — Landing Page Irresistible Offer, Auth Modal & Mode PIN Pengasuh
   ===================================================================== */
(function (global) {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rp = n => 'Rp' + Number(n || 0).toLocaleString('id-ID');

  function renderLanding(ctx) {
    return Q('publik.config', {}).then(cfg => {
      if (ctx.basi()) return;
      cfg = cfg || { hargaCoret: 149000, hargaTahunan: 79000, hargaLifetime: 129000, kuotaTotal: 200, kuotaSisa: 43, linkTahunan: '#', linkLifetime: '#' };
      ctx.el.innerHTML = `
      <header class="pub-nav">
        <div class="pub-wrap pub-nav-in">
          <a href="#/" class="brand"><span class="brand-ic">${ic('home')}</span> TenangDiRumah</a>
          <nav class="pub-links">
            <a href="#fitur">Fitur Harian</a>
            <a href="#harga">Paket &amp; Bonus</a>
            <a href="#garansi">Garansi 7 Malam</a>
            <a href="#/sop?t=sop_demo_rina">Mode Pengasuh</a>
          </nav>
          <div class="row">
            <button class="btn sm ghost" style="color:#fff" data-buka-login>Masuk</button>
            <button class="btn sm accent pill" data-buka-daftar>Coba Gratis 3 Malam</button>
          </div>
        </div>
      </header>

      <main class="pub-wrap">
        <section class="hero">
          <div class="stack">
            <div class="row">
              <span class="badge ok">${ic('shield', 'sm')} Khusus Ibu Bekerja · Anak 3–10 Tahun</span>
              ${API.pakaiMock() ? '<span class="badge warn">Mode Demo Interaktif Aktif</span>' : ''}
            </div>
            <h1>Pulang Kerja Disambut Pelukan, Bukan Drama Rebutan HP &amp; Bentakan PR</h1>
            <p class="hero-sub">Aplikasi harian ringan langsung dari HP untuk membereskan <b>Jam Kritis 18.00–21.00</b> (lepas gadget tanpa tantrum, mandi mandiri &amp; belajar 10 menit <i>tanpa print kertas</i>) + <b>Bekal Subuh 15 Menit</b>.</p>
            <div class="row">
              <button class="btn accent" data-buka-daftar>${ic('sparkles')} Coba Gratis 3 Malam</button>
              <button class="btn outline" data-buka-login>${ic('key', 'sm')} Masuk / Aktivasi Kode</button>
            </div>
            <div class="row small muted">
              <span>${ic('check', 'sm')} Tanpa kartu kredit</span>
              <span>${ic('check', 'sm')} Nol print PDF</span>
              <span>${ic('check', 'sm')} Bisa dipasang ke layar HP (PWA)</span>
            </div>
            <div class="card sand stack-sm" style="padding:14px 16px">
              <b class="small">Ingin langsung menjajal layar dalamnya sekarang?</b>
              <div class="row">
                <button class="btn sm primary" data-demo-ibu>${ic('moon', 'sm')} Masuk Demo Ibu (Bunda Rina)</button>
                <button class="btn sm" data-demo-admin>${ic('chart', 'sm')} Masuk Demo Owner/Admin</button>
                <a class="btn sm" href="#/sop?t=sop_demo_rina">${ic('lock', 'sm')} Coba Mode PIN Pengasuh (1234)</a>
              </div>
            </div>
          </div>

          <div class="phone-mock">
            <div class="between">
              <div><b style="font-size:15px">Misi Malam Kakak Arka</b><div class="small muted">7 Tahun · SD Awal</div></div>
              <span class="badge gold tabular">${ic('star', 'sm')} 14 / 20</span>
            </div>
            <div class="card sand" style="padding:14px;text-align:center">
              <div class="small muted">Timer Anti-Tantrum "Kapten Waktu"</div>
              <div class="timer-num tabular" style="font-size:32px;margin:4px 0">05:00</div>
              <span class="badge ok">Bukan Mama yang marah, Kapten Roket istirahat!</span>
            </div>
            <div class="stack-sm">
              <div class="misi-card done" style="padding:10px 12px;pointer-events:none"><div><b>1. Taruh Gadget dengan Senyum</b><div class="small muted">+1 Bintang Mandiri</div></div><div class="misi-btn-chk" style="width:40px;height:40px">${ic('check')}</div></div>
              <div class="misi-card done" style="padding:10px 12px;pointer-events:none"><div><b>2. Mandi Sore Segar</b><div class="small muted">Tersinkron dari HP Pengasuh</div></div><div class="misi-btn-chk" style="width:40px;height:40px">${ic('check')}</div></div>
              <div class="misi-card" style="padding:10px 12px;pointer-events:none"><div><b>3. Misi Belajar &amp; Pillow Talk 10m</b><div class="small muted">Tanpa print kertas · Bebas iklan</div></div><div class="misi-btn-chk" style="width:40px;height:40px">${ic('star', 'sm')}</div></div>
            </div>
          </div>
        </section>

        <section id="fitur" class="sec">
          <div class="sec-h">
            <span class="badge info" style="justify-self:center">Dirancang Untuk Ibu dengan Sisa Energi 10%</span>
            <h2>Semua Masalah Harian Beres di 1 Aplikasi Ringan</h2>
            <p class="muted">Tidak perlu lagi beli tumpukan PDF worksheet yang malas dicetak atau bingung memikirkan menu bekal pukul 5 subuh.</p>
          </div>
          <div class="grid-3">
            <div class="card hoverable stack-sm">
              <span class="badge ok" style="justify-self:start">${ic('rocket', 'sm')} Core #1</span>
              <h3>Timer Kapten Waktu &amp; 5 Misi Mandiri</h3>
              <p class="small muted">Anak menaruh HP karena hitung mundur visual ramah anak, lalu menekan sendiri 5 kartu rutinitas demi menabung bintang Tiket Akhir Pekan.</p>
            </div>
            <div class="card hoverable stack-sm">
              <span class="badge info" style="justify-self:start">${ic('book', 'sm')} Core #2</span>
              <h3>Belajar 10 Menit Tanpa Print + Pillow Talk</h3>
              <p class="small muted">1 misi interaktif harian sesuai umur (3–5, 6–8, 9–10 thn) + pertanyaan obrolan menjelang tidur &amp; 25 skrip kalimat penenang anti-bentak.</p>
            </div>
            <div class="card hoverable stack-sm">
              <span class="badge warn" style="justify-self:start">${ic('utensils', 'sm')} Bonus #1 &amp; #2</span>
              <h3>Dapur Bekal 15 Menit + Link SOP Pengasuh</h3>
              <p class="small muted">Generator bekal <i>picky eater</i> dengan pengingat <i>thawing</i> jam 20.00, 1-klik list belanja WA, dan Papan SOP ber-PIN untuk ART/Nenek/Ayah.</p>
            </div>
          </div>
        </section>

        <section id="harga" class="sec">
          <div class="sec-h">
            <span class="badge gold" style="justify-self:center">Batch Perdana Founding Moms · Sisa ${cfg.kuotaSisa} dari ${cfg.kuotaTotal} Kuota</span>
            <h2>Jauh Lebih Hemat dari 1 Bulan Les atau Katering Bekal</h2>
            <p class="muted">Bandingkan dengan biaya les/bimbel Rp500.000/bulan atau katering bekal Rp600.000/bulan. Coba dulu gratis 3 malam tanpa risiko.</p>
          </div>
          <div class="grid-2" style="max-width:860px;margin:0 auto">
            <div class="card price-card featured stack">
              <div class="between">
                <h3>Paket Founding Moms (1 Tahun)</h3>
                <span class="badge ok">Paling Laris</span>
              </div>
              <div>
                <div class="price-old tabular">${rp(cfg.hargaCoret)}</div>
                <div class="price-big tabular">${rp(cfg.hargaTahunan)} <span class="small muted" style="font-weight:500">/ tahun</span></div>
                <div class="small muted">Setara Rp216 perak per hari · Hingga 5 profil anak</div>
              </div>
              <ul class="chk-list">
                <li>${ic('check', 'sm')} Timer Kapten Waktu + Papan 5 Misi Bintang &amp; Hadiah</li>
                <li>${ic('check', 'sm')} 365 Misi Belajar 10 Menit Tanpa Print + Pillow Talk</li>
                <li>${ic('check', 'sm')} <b>BONUS 1:</b> Generator Bekal 15 Menit Anti-GTM + WA Belanja</li>
                <li>${ic('check', 'sm')} <b>BONUS 2:</b> Link Papan SOP Pengasuh / Ayah ber-PIN 4 Angka</li>
                <li>${ic('check', 'sm')} <b>BONUS 3:</b> Kamus Kalimat Penenang Ibu + Kartu Story PNG</li>
              </ul>
              <div class="stack-sm">
                <a class="btn accent full" href="${esc(cfg.linkTahunan)}" target="_blank" rel="noopener">Beli via QRIS Mayar / Lynk.id ${ic('external', 'sm')}</a>
                <button class="btn outline full" data-buka-daftar>Atau Coba Gratis 3 Malam Dulu</button>
              </div>
            </div>

            <div class="card price-card stack">
              <div class="between">
                <h3>Paket Lifetime Keluarga</h3>
                <span class="badge gold">Sekali Bayar</span>
              </div>
              <div>
                <div class="price-old tabular">Rp299.000</div>
                <div class="price-big tabular">${rp(cfg.hargaLifetime)} <span class="small muted" style="font-weight:500">selamanya</span></div>
                <div class="small muted">Bayar sekali, pakai dari anak usia 3 sampai 10 tahun</div>
              </div>
              <ul class="chk-list">
                <li>${ic('check', 'sm')} Seluruh fitur inti &amp; 3 bonus selamanya tanpa perpanjangan</li>
                <li>${ic('check', 'sm')} Mendukung kakak-adik hingga 5 profil anak dalam 1 akun</li>
                <li>${ic('check', 'sm')} Semua pembaruan katalog misi &amp; resep bekal gratis</li>
                <li>${ic('check', 'sm')} Akses Asisten AI Saran Bekal &amp; Misi Personal</li>
              </ul>
              <div class="stack-sm" style="margin-top:auto">
                <a class="btn primary full" href="${esc(cfg.linkLifetime)}" target="_blank" rel="noopener">Ambil Akses Lifetime QRIS ${ic('external', 'sm')}</a>
                <button class="btn ghost full" data-buka-login>Sudah punya kode? Aktifkan di sini</button>
              </div>
            </div>
          </div>
        </section>

        <section id="garansi" class="sec">
          <div class="card sand" style="max-width:860px;margin:0 auto;display:flex;flex-wrap:wrap;gap:18px;align-items:center">
            <div style="width:58px;height:58px;border-radius:16px;background:var(--primary);color:#fff;display:grid;place-items:center;flex-shrink:0">${ic('shield', 'lg')}</div>
            <div style="flex:1;min-width:240px" class="stack-sm">
              <h3>Garansi "7 Malam Bebas Drama" — 100% Uang Kembali</h3>
              <p class="small muted">Pakai bersama si kecil selama 7 malam. Jika anak tidak antusias dan malam Bunda tidak terasa lebih ringan, tekan 1 tombol klaim di menu Akun — uang dikembalikan penuh 100% tanpa pertanyaan berbelit.</p>
            </div>
          </div>
        </section>
      </main>`;

      ctx.el.querySelectorAll('[data-buka-daftar]').forEach(b => b.onclick = () => bukaModalAuth('daftar'));
      ctx.el.querySelectorAll('[data-buka-login]').forEach(b => b.onclick = () => bukaModalAuth('login'));
      const dIbu = ctx.el.querySelector('[data-demo-ibu]');
      if (dIbu) dIbu.onclick = () => loginCepat('rina@demo.id', '123456', dIbu);
      const dAdm = ctx.el.querySelector('[data-demo-admin]');
      if (dAdm) dAdm.onclick = () => loginCepat('admin@tenangdirumah.id', 'admin123', dAdm);
    });
  }

  async function loginCepat(email, password, btn) {
    if (btn) btn.disabled = true;
    try {
      const res = await T('auth.login', { email, password }, { lengkap: true, sesudah: [['auth.boot', {}]] });
      Sesi.simpan(res.data.token, res.data.me);
      const boot = res.sesudah && res.sesudah[0];
      if (boot && boot.ok) Sesi.terapkanBoot(boot.data);
      else Sesi.terapkanBoot(await API.panggil('auth.boot', {}));
      UI.toast(res.message || 'Berhasil masuk!', 'ok');
      location.hash = res.data.me.role === 'ADMIN' ? '#/admin' : '#/malam';
    } catch (e) {
      UI.toast(e.message, 'bad');
    } finally { if (btn) btn.disabled = false; }
  }

  function bukaModalAuth(tabAwal) {
    let tab = tabAwal || 'daftar';
    const mod = UI.modal({
      judul: tab === 'daftar' ? 'Mulai Trial Gratis 3 Malam' : 'Masuk ke TenangDiRumah',
      isi: `
        <div class="row" style="margin-bottom:6px">
          <button class="btn sm ${tab === 'daftar' ? 'primary' : ''}" data-t="daftar">Daftar Trial 3 Malam</button>
          <button class="btn sm ${tab === 'login' ? 'primary' : ''}" data-t="login">Masuk Akun</button>
        </div>
        <form id="fAuth" class="stack-sm">
          <div data-only="daftar" class="stack-sm" ${tab === 'login' ? 'hidden' : ''}>
            <div class="field"><label>Nama Panggilan Ibu</label><input class="input" name="namaIbu" placeholder="mis. Bunda Rina"></div>
            <div class="grid-2">
              <div class="field"><label>Nama Panggilan Anak</label><input class="input" name="namaAnak" placeholder="mis. Kakak Arka"></div>
              <div class="field"><label>Usia Anak (3–10 Thn)</label><input class="input" name="usiaAnak" type="number" min="3" max="10" value="6"></div>
            </div>
            <div class="field"><label>Nomor WhatsApp (opsional)</label><input class="input" name="noWa" placeholder="0812xxxxxxxx"></div>
          </div>
          <div class="field"><label>Email</label><input class="input" name="email" type="email" required placeholder="bunda@email.com"></div>
          <div class="field"><label>Kata Sandi</label><input class="input" name="password" type="password" required placeholder="Minimal 6 karakter"></div>
          <div data-only="daftar" class="field" ${tab === 'login' ? 'hidden' : ''}>
            <label>Kode Lisensi Mayar / Lynk.id (opsional jika sudah beli)</label>
            <input class="input mono" name="kodeLisensi" placeholder="TDR-XXXX-XXXX">
          </div>
          <div class="err-inline" id="errAuth"></div>
          <button class="btn accent full" type="submit" id="btnAuthGo">${tab === 'daftar' ? 'Aktifkan Trial Gratis 3 Malam' : 'Masuk Sekarang'}</button>
        </form>`
    });

    const f = mod.el.querySelector('#fAuth'), err = mod.el.querySelector('#errAuth'), btn = mod.el.querySelector('#btnAuthGo');
    mod.el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
      tab = b.dataset.t;
      mod.el.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('primary', x.dataset.t === tab));
      mod.el.querySelectorAll('[data-only="daftar"]').forEach(el => el.hidden = tab !== 'daftar');
      btn.textContent = tab === 'daftar' ? 'Aktifkan Trial Gratis 3 Malam' : 'Masuk Sekarang';
      err.textContent = '';
    });

    f.onsubmit = async e => {
      e.preventDefault(); err.textContent = ''; btn.disabled = true;
      const fd = Object.fromEntries(new FormData(f).entries());
      try {
        const aksi = tab === 'daftar' ? 'auth.daftar' : 'auth.login';
        const res = await T(aksi, fd, { lengkap: true, sesudah: [['auth.boot', {}]] });
        Sesi.simpan(res.data.token, res.data.me);
        const boot = res.sesudah && res.sesudah[0];
        if (boot && boot.ok) Sesi.terapkanBoot(boot.data);
        else Sesi.terapkanBoot(await API.panggil('auth.boot', {}));
        mod.tutup();
        UI.toast(res.message || 'Berhasil masuk!', 'ok');
        if (res.data.pinAwal) UI.toast('PIN Papan Pengasuh otomatis Anda: ' + res.data.pinAwal, 'info');
        location.hash = res.data.me.role === 'ADMIN' ? '#/admin' : '#/malam';
      } catch (ex) {
        err.textContent = ex.message;
      } finally { btn.disabled = false; }
    };
  }

  // =====================================================================
  // MODE PIN PENGASUH / AYAH (#/sop?t=...)
  // =====================================================================
  function renderSopPin(ctx) {
    const token = ctx.q.t || 'sop_demo_rina';
    let pin = '';
    let dataSop = null;

    function gambarGate(errMsg) {
      ctx.el.innerHTML = `
      <div class="pub-wrap" style="padding:36px 16px;max-width:440px">
        <div class="card stack" style="text-align:center">
          <div style="width:54px;height:54px;border-radius:16px;background:var(--primary);color:#fff;display:grid;place-items:center;margin:0 auto">${ic('lock', 'lg')}</div>
          <h2>Papan SOP Rumah</h2>
          <p class="small muted">Masukkan <b>PIN 4 angka</b> dari Ibu untuk melihat jadwal anak &amp; mencentang tugas sore.</p>
          ${API.pakaiMock() ? '<span class="badge warn" style="justify-self:center">PIN Demo: 1234</span>' : ''}
          <div class="pin-dots">
            ${[0, 1, 2, 3].map(i => `<div class="pin-dot ${pin.length > i ? 'filled' : ''}">${pin.length > i ? '•' : ''}</div>`).join('')}
          </div>
          ${errMsg ? `<div class="err-inline">${esc(errMsg)}</div>` : ''}
          <div class="pin-pad">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, '⌫'].map(k => `<button class="pin-key" data-k="${k}">${k}</button>`).join('')}
          </div>
          <a href="#/" class="btn ghost sm">← Kembali ke Beranda</a>
        </div>
      </div>`;
      ctx.el.querySelectorAll('[data-k]').forEach(b => b.onclick = async () => {
        const k = b.dataset.k;
        if (k === 'C') pin = '';
        else if (k === '⌫') pin = pin.slice(0, -1);
        else if (pin.length < 4) pin += k;
        if (pin.length === 4) {
          try {
            dataSop = await API.panggil('sop.bukaPin', { token, pin });
            gambarPapan();
          } catch (e) {
            const msg = e.message; pin = ''; gambarGate(msg);
          }
        } else gambarGate('');
      });
    }

    function gambarPapan() {
      const s = dataSop.sop || {};
      const hariIni = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][new Date().getDay()];
      const besok = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'][new Date().getDay()];
      const seragamBesok = (s.seragam && (s.seragam[besok] || s.seragam.Senin)) || 'Cek grup kelas';
      ctx.el.innerHTML = `
      <header class="pub-nav"><div class="pub-wrap pub-nav-in"><span class="brand">${ic('clipboard')} ${esc(dataSop.namaKeluarga)}</span><a href="#/" class="btn sm ghost" style="color:#fff">Keluar</a></div></header>
      <main class="pub-wrap stack" style="padding:22px 16px 60px;max-width:720px">
        <div class="card" style="background:var(--ok-bg);border-color:var(--ok-ink)">
          <div class="small" style="color:var(--ok-ink);font-weight:700">PESAN IBU HARI INI (${hariIni})</div>
          <p style="font-size:17px;font-weight:600;margin-top:4px;color:var(--ok-ink)">${esc(s.pesan_hari_ini || 'Terima kasih sudah menjaga si kecil hari ini!')}</p>
        </div>
        <div class="grid-2">
          <div class="card stack-sm">
            <span class="badge bad" style="justify-self:start">${ic('clock', 'sm')} Aturan Layar / HP</span>
            <p style="font-size:16px;font-weight:600">${esc(s.aturan_layar_teks || 'Maksimal 45 menit, berhenti sebelum Ibu pulang.')}</p>
          </div>
          <div class="card stack-sm">
            <span class="badge info" style="justify-self:start">${ic('clipboard', 'sm')} Seragam Besok (${besok})</span>
            <p style="font-size:16px;font-weight:600">${esc(seragamBesok)}</p>
            <div class="small muted">${esc(s.jadwal_makan_teks || '')}</div>
          </div>
        </div>
        <div class="card stack-sm">
          <div class="between"><h3>Checklist Sore Anak</h3><span class="badge ok">Tersinkron ke HP Ibu</span></div>
          ${(dataSop.anak || []).map(a => `
            <div class="card sand stack-sm" style="padding:14px">
              <b>${esc(a.nama)} (${a.usia} Thn)</b>
              ${[['gadget', 'HP / Gadget sudah berhenti'], ['mandi', 'Sudah mandi sore segar'], ['makan', 'Sudah makan sore / malam']].map(([k, lbl]) => {
                const cek = !!(a.rutinitas && a.rutinitas[k]);
                return `<div class="misi-card ${cek ? 'done' : ''}" data-chk-a="${esc(a.id)}" data-chk-k="${k}">
                  <b>${lbl}</b><div class="misi-btn-chk">${cek ? ic('check') : ''}</div>
                </div>`;
              }).join('')}
            </div>`).join('')}
        </div>
        <div class="card stack-sm"><b>Catatan Darurat:</b><p class="muted">${esc(s.kontak_darurat_catatan || '-')}</p></div>
      </main>`;

      ctx.el.querySelectorAll('[data-chk-a]').forEach(el => el.onclick = async () => {
        const aid = el.dataset.chkA, k = el.dataset.chkK;
        const aObj = dataSop.anak.find(x => x.id === aid);
        const baru = !(aObj.rutinitas && aObj.rutinitas[k]);
        aObj.rutinitas[k] = baru;
        gambarPapan(); // Optimistic UI instan
        try {
          await API.panggil('sop.centangSore', { token, pin, anakId: aid, kunciTugas: k, selesai: baru }, { diam: true });
          UI.toast('Tersinkron ke HP Ibu!', 'ok');
        } catch (e) { UI.toast(e.message, 'bad'); }
      });
    }

    gambarGate('');
    return Promise.resolve();
  }

  global.HalamanPublik = { renderLanding, renderSopPin, bukaModalAuth };
})(window);
