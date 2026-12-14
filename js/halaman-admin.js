/* =====================================================================
   halaman-admin.js — Panel Owner Bisnis Digital TenangDiRumah
   Mencakup: KPI & Grafik Konversi SVG, Generator Lisensi Massal + CSV Mayar/Lynk,
   WA CRM & Blast Ber-Batch, Migrasi Database Dry-Run/Delta-Sync, Rahasia, & Setup API AI
   ===================================================================== */
(function (global) {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rp = n => 'Rp' + Number(n || 0).toLocaleString('id-ID');

  function unduhCsv(namaFile, rows) {
    const csv = rows.map(r => r.map(c => '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"').join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    a.download = namaFile; a.click();
  }

  function renderAdmin(ctx) {
    const tab = ctx.q.tab || 'ringkasan';
    if (tab === 'lisensi') return renderTabLisensi(ctx);
    if (tab === 'crm') return renderTabCrm(ctx);
    if (tab === 'ai') return renderTabAi(ctx);
    if (tab === 'migrasi') return renderTabMigrasi(ctx);
    return renderTabRingkasan(ctx);
  }

  function renderTabRingkasan(ctx) {
    return Q('admin.dashboard', {}).then(d => {
      if (ctx.basi()) return;
      const k = d.kpi || {}, tren = d.tren14Hari || [], maks = Math.max(4, ...tren.map(t => t.daftar));
      const p = d.pengaturan || {}, r = d.rahasiaStatus || {};

      ctx.el.innerHTML = `
      <div class="stack">
        <div class="between">
          <div><h2>Dashboard Owner TenangDiRumah</h2><p class="small muted">Pantau pertumbuhan Trial 3 Malam, konversi Mayar/Lynk.id, dan antrean garansi.</p></div>
          <a class="btn sm primary" href="#/admin?tab=lisensi">${ic('key', 'sm')} Generate Stok Lisensi</a>
        </div>

        <div class="grid-4">
          <div class="card"><div class="small muted">Total Ibu Terdaftar</div><div class="price-big tabular">${k.totalIbu || 0}</div><div class="small muted">Trial aktif: ${k.trialAktif || 0}</div></div>
          <div class="card"><div class="small muted">Member Premium</div><div class="price-big tabular">${k.memberPremium || 0}</div><div class="small muted">Konversi: ${k.konversiPersen || 0}%</div></div>
          <div class="card"><div class="small muted">Estimasi Omzet</div><div class="price-big tabular" style="font-size:26px">${rp(k.omzetRp)}</div><div class="small muted">Tahunan: ${d.paketSplit.tahunan} · Life: ${d.paketSplit.lifetime}</div></div>
          <div class="card"><div class="small muted">Stok Lisensi / Garansi</div><div class="price-big tabular">${k.stokLisensiTersedia || 0}</div><div class="small ${k.antreanGaransi ? 'err-inline' : 'muted'}">Antrean Garansi: ${k.antreanGaransi || 0}</div></div>
        </div>

        <div class="card stack-sm">
          <h3>Tren Pendaftaran 14 Hari Terakhir</h3>
          <svg viewBox="0 0 700 160" style="width:100%;height:auto;max-height:175px">
            ${tren.map((t, i) => {
              const x = 16 + i * 48, h = Math.max(6, Math.round((t.daftar / maks) * 100)), y = 124 - h;
              return `<g><rect x="${x}" y="${y}" width="26" height="${h}" rx="6" fill="#235D4E"/>
                <text x="${x + 13}" y="${y - 5}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${t.daftar}</text>
                <text x="${x + 13}" y="144" text-anchor="middle" font-size="10" fill="#5C6460">${t.label}</text></g>`;
            }).join('')}
          </svg>
        </div>

        <div class="grid-2">
          <form class="card stack-sm" id="fSetPub">
            <h3>Pengaturan Link Checkout &amp; Harga Promo</h3>
            <div class="field"><label>Link Checkout Tahunan (Mayar/Lynk.id)</label><input class="input" name="LINK_CHECKOUT_TAHUNAN" value="${esc(p.LINK_CHECKOUT_TAHUNAN || p.linkTahunan || '')}"></div>
            <div class="field"><label>Link Checkout Lifetime</label><input class="input" name="LINK_CHECKOUT_LIFETIME" value="${esc(p.LINK_CHECKOUT_LIFETIME || p.linkLifetime || '')}"></div>
            <div class="grid-2">
              <div class="field"><label>Harga Tahunan (Rp)</label><input class="input tabular" name="HARGA_TAHUNAN" type="number" value="${esc(p.HARGA_TAHUNAN || p.hargaTahunan || 79000)}"></div>
              <div class="field"><label>Harga Lifetime (Rp)</label><input class="input tabular" name="HARGA_LIFETIME" type="number" value="${esc(p.HARGA_LIFETIME || p.hargaLifetime || 129000)}"></div>
            </div>
            <button class="btn primary" type="submit">Simpan Pengaturan Publik</button>
          </form>

          <div class="card stack-sm">
            <h3>Kunci Rahasia (Script Properties)</h3>
            <p class="small muted">Disimpan aman di Script Properties server, tidak pernah tampil mentah di Sheets/browser.</p>
            <div class="field">
              <label>FONNTE_TOKEN (WhatsApp Gateway) — ${r.FONNTE_TOKEN && r.FONNTE_TOKEN.ada ? '<span class="badge ok">' + esc(r.FONNTE_TOKEN.samar) + '</span>' : '<span class="badge bad">Belum diisi</span>'}</label>
              <div class="row"><input class="input" style="flex:1" type="password" id="inFonnte" placeholder="Tempel Token Fonnte baru"><button class="btn sm primary" data-simpan-rah="FONNTE_TOKEN">Simpan</button></div>
            </div>
            <div class="field">
              <label>WEBHOOK_TOKEN (Auto Order Mayar/Lynk) — ${r.WEBHOOK_TOKEN && r.WEBHOOK_TOKEN.ada ? '<span class="badge ok">' + esc(r.WEBHOOK_TOKEN.samar) + '</span>' : '<span class="badge bad">Belum diisi</span>'}</label>
              <div class="row"><input class="input" style="flex:1" type="password" id="inWebhook" placeholder="Tempel Webhook Secret"><button class="btn sm primary" data-simpan-rah="WEBHOOK_TOKEN">Simpan</button></div>
            </div>
          </div>
        </div>

        <div class="card stack-sm">
          <h3>Antrean Klaim Garansi 7 Malam</h3>
          ${(d.klaimGaransi || []).length === 0 ? '<p class="small muted">Belum ada pengajuan klaim garansi — semua Bunda puas!</p>' : `
          <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Kode</th><th>Pembeli</th><th>Catatan Refund</th><th>Aksi</th></tr></thead><tbody>
            ${d.klaimGaransi.map(g => `<tr><td class="mono">${esc(g.kode_aktivasi)}</td><td>${esc(g.nama_pembeli)} (${esc(g.email_pembeli)})</td><td class="small">${esc(g.catatan)}</td><td><button class="btn sm danger" data-refund="${esc(g.id)}">Tandai Refund Selesai</button></td></tr>`).join('')}
          </tbody></table></div>`}
        </div>
      </div>`;

      ctx.el.querySelector('#fSetPub').onsubmit = async e => {
        e.preventDefault();
        try { await T('admin.pengaturan', Object.fromEntries(new FormData(e.target).entries())); UI.toast('Pengaturan checkout disimpan!', 'ok'); } catch (ex) { UI.toast(ex.message, 'bad'); }
      };
      ctx.el.querySelectorAll('[data-simpan-rah]').forEach(b => b.onclick = async () => {
        const k = b.dataset.simpanRah, inp = ctx.el.querySelector(k === 'FONNTE_TOKEN' ? '#inFonnte' : '#inWebhook');
        if (!inp.value.trim()) return UI.toast('Isi token terlebih dahulu.', 'warn');
        try { await T('admin.rahasia', { kunci: k, nilai: inp.value.trim() }); inp.value = ''; UI.toast(k + ' tersimpan di Script Properties!', 'ok'); Router.muatUlang(); } catch (ex) { UI.toast(ex.message, 'bad'); }
      });
      ctx.el.querySelectorAll('[data-refund]').forEach(b => b.onclick = async () => {
        try { await T('admin.ubahLisensi', { id: b.dataset.refund, status: 'GARANSI_REFUND' }); UI.toast('Refund dicatat & lisensi dinonaktifkan.', 'ok'); Router.muatUlang(); } catch (ex) { UI.toast(ex.message, 'bad'); }
      });
    });
  }

  function renderTabLisensi(ctx) {
    return Q('admin.lisensi', { status: 'SEMUA' }).then(list => {
      if (ctx.basi()) return;
      ctx.el.innerHTML = `
      <div class="stack">
        <div class="between">
          <div><h2>Manajemen &amp; Stok Kode Lisensi</h2><p class="small muted">Buat kode aktivasi satuan atau massal (hingga 200 kode), lalu ekspor CSV untuk diunggah ke Lynk.id / Mayar.id.</p></div>
          <button class="btn sm" id="btnCsvLic">${ic('download', 'sm')} Ekspor Stok Tersedia (CSV)</button>
        </div>

        <form class="card row" id="fGenLic">
          <select class="select" style="width:170px" name="paket"><option value="TAHUNAN">Tahunan (Rp79rb)</option><option value="LIFETIME">Lifetime (Rp129rb)</option></select>
          <select class="select" style="width:150px" name="sumber"><option value="LYNK.ID">Lynk.id</option><option value="MAYAR">Mayar.id</option><option value="MANUAL">Manual WA</option></select>
          <input class="input tabular" style="width:110px" name="jumlah" type="number" min="1" max="200" value="10">
          <button class="btn primary" type="submit">${ic('plus', 'sm')} Generate Kode Massal</button>
        </form>

        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Kode Aktivasi</th><th>Paket</th><th>Kanal</th><th>Status</th><th>Pembeli</th><th>Aksi</th></tr></thead>
          <tbody>
            ${list.map(l => `<tr>
              <td class="mono" style="font-weight:600">${esc(l.kode_aktivasi)}</td>
              <td>${esc(l.tipe_paket)}</td>
              <td>${esc(l.sumber_kanal)}</td>
              <td><span class="badge ${l.status === 'TERSEDIA' ? 'ok' : l.status === 'TERPAKAI' ? 'info' : 'bad'}">${esc(l.status)}</span></td>
              <td class="small">${esc(l.email_pembeli || '-')}</td>
              <td><button class="btn sm ghost" data-copy="${esc(l.kode_aktivasi)}">${ic('copy', 'sm')} Salin</button></td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </div>`;

      ctx.el.querySelector('#fGenLic').onsubmit = async e => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(e.target).entries());
        try {
          const r = await T('admin.genLisensi', fd, { sesudah: [['admin.lisensi', { status: 'SEMUA' }]] });
          UI.toast(r.jumlah + ' kode lisensi baru siap dipakai!', 'ok'); Router.muatUlang();
        } catch (ex) { UI.toast(ex.message, 'bad'); }
      };
      ctx.el.querySelector('#btnCsvLic').onclick = () => {
        const siap = list.filter(x => x.status === 'TERSEDIA');
        unduhCsv('stok-lisensi-tenangdirumah.csv', [['kode_aktivasi', 'tipe_paket', 'sumber_kanal']].concat(siap.map(x => [x.kode_aktivasi, x.tipe_paket, x.sumber_kanal])));
        UI.toast(siap.length + ' kode tersedia diekspor ke CSV.', 'ok');
      };
      ctx.el.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => {
        navigator.clipboard.writeText(b.dataset.copy).then(() => UI.toast('Disalin: ' + b.dataset.copy, 'ok'));
      });
    });
  }

  function renderTabCrm(ctx) {
    return Q('crm.list', {}).then(d => {
      if (ctx.basi()) return;
      const n = d.notif || {};
      ctx.el.innerHTML = `
      <div class="stack">
        <div class="between">
          <div><h2>WhatsApp CRM (Fonnte) &amp; Blast Ber-Batch</h2><p class="small muted">Antrean non-blocking, penghormatan Opt-Out, dan sinkronisasi kontak Ibu otomatis.</p></div>
          <button class="btn sm primary" id="btnCrmSync">${ic('refresh', 'sm')} Sinkronisasi Kontak</button>
        </div>

        <div class="grid-2">
          <div class="card stack-sm">
            <h3>Saklar Notifikasi Otomatis</h3>
            <label class="row"><input type="checkbox" id="swWa" ${n.waAktif ? 'checked' : ''}> Aktifkan Notifikasi WhatsApp (Fonnte)</label>
            <label class="row"><input type="checkbox" id="swEm" ${n.emailAktif ? 'checked' : ''}> Aktifkan Notifikasi Email (MailApp)</label>
            <button class="btn sm primary" style="justify-self:start" id="btnSimpanNotif">Simpan Saklar</button>
          </div>

          <form class="card stack-sm" id="fBlast">
            <h3>Kirim Blast WA Aman (Ber-Batch + Jeda)</h3>
            <div class="field"><label>Judul Kampanye</label><input class="input" name="judul" required placeholder="mis. Promo Founding Moms Sisa 20 Slot"></div>
            <div class="field"><label>Segmen Sasaran (Opt-Out dilewati otomatis)</label><select class="select" name="sasaran"><option value="SEMUA">Semua Kontak Aktif</option><option value="Trial">Hanya Ibu Trial</option><option value="Premium">Hanya Member Premium</option></select></div>
            <div class="field"><label>Pesan (gunakan {nama})</label><textarea class="textarea" name="pesan" required placeholder="Halo Bunda {nama}, jangan lupa cek misi malam ini ya!"></textarea></div>
            <button class="btn accent" type="submit">${ic('send', 'sm')} Masukkan ke Antrean Blast</button>
          </form>
        </div>

        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Nama Ibu</th><th>WhatsApp</th><th>Segmen</th><th>Status WA</th><th>Opt-Out</th></tr></thead>
          <tbody>
            ${(d.kontak || []).map(k => `<tr>
              <td><b>${esc(k.Nama)}</b><div class="small muted">${esc(k.Email)}</div></td>
              <td class="mono">${esc(k.NoWA)}</td>
              <td><span class="badge ${k.Segmen === 'Premium' ? 'ok' : 'warn'}">${esc(k.Segmen)}</span></td>
              <td class="small">${esc(k.StatusWA || 'Belum Dicek')}</td>
              <td><button class="btn sm ${k.OptOut === 'YA' ? 'danger-soft' : ''}" data-opt="${esc(k.KontakID)}" data-val="${k.OptOut === 'YA' ? '0' : '1'}">${k.OptOut === 'YA' ? 'Opt-Out (YA)' : 'Aktif'}</button></td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </div>`;

      ctx.el.querySelector('#btnCrmSync').onclick = async () => { try { const r = await T('crm.sync', {}); UI.toast('CRM disinkronkan!', 'ok'); Router.muatUlang(); } catch (e) { UI.toast(e.message, 'bad'); } };
      ctx.el.querySelector('#btnSimpanNotif').onclick = async () => { try { await T('notif.simpan', { waAktif: ctx.el.querySelector('#swWa').checked, emailAktif: ctx.el.querySelector('#swEm').checked }); UI.toast('Saklar notifikasi disimpan!', 'ok'); } catch (e) { UI.toast(e.message, 'bad'); } };
      ctx.el.querySelector('#fBlast').onsubmit = async e => {
        e.preventDefault();
        try { const r = await T('crm.blast', Object.fromEntries(new FormData(e.target).entries())); UI.toast('Blast masuk antrean (' + r.total + ' kontak)!', 'ok'); e.target.reset(); } catch (ex) { UI.toast(ex.message, 'bad'); }
      };
      ctx.el.querySelectorAll('[data-opt]').forEach(b => b.onclick = async () => {
        try { await T('crm.optout', { id: b.dataset.opt, optOut: b.dataset.val === '1' }); Router.muatUlang(); } catch (e) { UI.toast(e.message, 'bad'); }
      });
    });
  }

  function renderTabAi(ctx) {
    ctx.el.innerHTML = `<div class="stack"><div><h2>Setup API AI Multi-Penyedia (Failover)</h2><p class="small muted">Konfigurasi Gemini, Groq, OpenRouter, atau Mistral. Kunci disimpan aman di Script Properties.</p></div><div id="panelAiBox"></div></div>`;
    AiSetup.pasang(ctx.el.querySelector('#panelAiBox'), {
      api: (aksi, data, op) => API.callAi(aksi, data, op),
      toast: (m, j) => UI.toast(m, j)
    });
    return Promise.resolve();
  }

  function renderTabMigrasi(ctx) {
    ctx.el.innerHTML = `
    <div class="stack" style="max-width:780px">
      <div><h2>Migrasi &amp; Delta-Sync Database Spreadsheet</h2><p class="small muted">Upgrade versi aplikasi tanpa menyentuh spreadsheet lama. Berbasis nama header, upsert idempoten, dan wajib Dry-Run dulu.</p></div>
      <div class="card stack-sm">
        <div class="field"><label>ID atau URL Google Spreadsheet Lama</label><input class="input mono" id="inMigId" placeholder="https://docs.google.com/spreadsheets/d/1ABC.../edit"></div>
        <div class="row">
          <button class="btn primary" id="btnDryRun">${ic('database', 'sm')} 1. Pindai Dry-Run (Aman, Tidak Menulis)</button>
          <button class="btn accent" id="btnSyncRun" disabled>2. Eksekusi Delta-Sync Sekarang</button>
        </div>
        <div id="hasilMig"></div>
      </div>
    </div>`;
    const btnSync = ctx.el.querySelector('#btnSyncRun'), box = ctx.el.querySelector('#hasilMig');
    async function jalan(dryRun) {
      const sumberId = ctx.el.querySelector('#inMigId').value.trim();
      if (!sumberId && !API.pakaiMock()) return UI.toast('Masukkan ID/URL spreadsheet lama.', 'warn');
      try {
        const r = await T('migrasi.jalankan', { sumberId: sumberId || 'DEMO_LAMA', dryRun });
        if (dryRun) btnSync.disabled = false;
        UI.toast(dryRun ? 'Dry-Run selesai!' : 'Delta-Sync migrasi berhasil!', 'ok');
        box.innerHTML = `<div class="tbl-wrap" style="margin-top:10px"><table class="tbl"><thead><tr><th>Tab</th><th>Sumber</th><th>Tambah</th><th>Perbarui</th><th>Lewati</th></tr></thead><tbody>
          ${(r.laporan || []).map(x => `<tr><td class="mono">${esc(x.tab)}</td><td>${x.totalSumber}</td><td><span class="badge ok">+${x.inserted}</span></td><td><span class="badge info">~${x.updated}</span></td><td>${x.skipped}</td></tr>`).join('')}
        </tbody></table></div>`;
      } catch (e) { UI.toast(e.message, 'bad'); }
    }
    ctx.el.querySelector('#btnDryRun').onclick = () => jalan(true);
    btnSync.onclick = () => jalan(false);
    return Promise.resolve();
  }

  global.HalamanAdmin = { renderAdmin };
})(window);
