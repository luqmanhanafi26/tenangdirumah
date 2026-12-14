/* =====================================================================
   halaman-ibu.js — Modul Harian Ibu & Anak (Beranda Malam, Belajar 10m, Dapur Subuh, Rumah & Laporan)
   Optimistic UI instan · Audio lembut Web Audio API · Canvas PNG Story · Print PDF · WA Export
   ===================================================================== */
(function (global) {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const RUTINITAS_ITEM = [
    { k: 'gadget', judul: 'Taruh Gadget dengan Senyum', sub: 'Berhenti main HP sesuai Timer Kapten Waktu' },
    { k: 'mandi', judul: 'Mandi Sore Segar', sub: 'Badan wangi & siap santai bersama Ibu' },
    { k: 'makan', judul: 'Makan Malam Lahap', sub: 'Makan tenang tanpa layar YouTube/HP' },
    { k: 'tas', judul: 'Siapkan Tas & Seragam Besok', sub: 'Cek buku, botol minum, dan seragam sekolah' },
    { k: 'gigi', judul: 'Sikat Gigi & Siap Tidur', sub: 'Lanjut Pillow Talk pelukan hangat' }
  ];

  // Suara lembut bawaan browser (nol file MP3 eksternal, 100% offline)
  function bunyiLembut(frek) {
    try {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      const ac = new AC(), osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'sine'; osc.frequency.value = frek || 523.25;
      g.gain.setValueAtTime(0.08, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.35);
      osc.connect(g); g.connect(ac.destination);
      osc.start(); osc.stop(ac.currentTime + 0.36);
    } catch (e) { }
  }

  let _anakDipilih = '';
  let _timerId = null, _timerSisa = 300, _timerJalan = false;

  function anakAktifId(list) {
    if (_anakDipilih && list.some(a => a.id === _anakDipilih)) return _anakDipilih;
    _anakDipilih = (list[0] && list[0].id) || '';
    return _anakDipilih;
  }

  // =====================================================================
  // 1. BERANDA MALAM & TIMER KAPTEN WAKTU (#/malam)
  // =====================================================================
  function renderMalam(ctx) {
    return Q('ibu.dashboard', { anakId: _anakDipilih }).then(d => {
      if (ctx.basi()) return;
      const anakList = d.anakList || [];
      const anak = d.anakAktif || anakList[0] || null;
      if (anak) _anakDipilih = anak.id;
      const log = d.logHariIni || {};
      const rut = Object.assign({}, log.rutinitas || {});
      const targetBintang = Number((anak && anak.target_bintang_hadiah) || 20);
      const punyaBintang = Number((anak && anak.total_bintang) || 0);
      const pct = Math.min(100, Math.round((punyaBintang / targetBintang) * 100));
      const sp = (Sesi.boot && Sesi.boot.statusPaket) || { paket: 'TRIAL', sisaHari: 3 };

      const fmtTimer = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');

      ctx.el.innerHTML = `
      <div class="stack">
        <div class="between">
          <div>
            <h2>Selamat Malam, ${esc((Sesi.me && Sesi.me.nama) || 'Bunda')}</h2>
            <p class="small muted">Tarik napas pelan. Cukup 15 menit tenang malam ini, tanpa teriak dan tanpa print kertas.</p>
          </div>
          <div class="row">
            <span class="badge ${sp.paket === 'TRIAL' ? 'warn' : 'ok'}">${sp.paket === 'TRIAL' ? 'Trial · Sisa ' + sp.sisaHari + ' Malam' : 'Paket ' + sp.paket}</span>
            ${anak ? `<span class="badge gold tabular" id="badgeBintang">${ic('star', 'sm')} ${punyaBintang} Bintang</span>` : ''}
          </div>
        </div>

        <div class="row">
          ${anakList.map(a => `<button class="chip-anak ${anak && a.id === anak.id ? 'active' : ''}" data-pilih-anak="${esc(a.id)}">${esc(a.nama_panggilan)} · ${a.usia_tahun} Thn</button>`).join('')}
          <button class="btn sm ghost" data-tambah-anak>${ic('plus', 'sm')} Tambah Anak</button>
        </div>

        ${!anak ? `<div class="card stack-sm" style="text-align:center;padding:36px"><h3>Belum Ada Profil Anak</h3><p class="muted">Buat profil si kecil (usia 3–10 tahun) agar misi otomatis menyesuaikan umurnya.</p><button class="btn primary" style="justify-self:center" data-tambah-anak>Buat Profil Anak Pertama</button></div>` : `
        <div class="ibu-cols">
          <div class="stack">
            <div class="card sand timer-box">
              <div class="row"><span class="badge ok">${ic('rocket', 'sm')} Timer Anti-Tantrum "Kapten Waktu"</span></div>
              <div class="timer-ring ${_timerSisa <= 120 && _timerJalan ? 'warn' : ''} ${_timerSisa === 0 ? 'done' : ''}" id="timerRing">
                <div>
                  <div class="timer-num tabular" id="timerAngka">${fmtTimer(_timerSisa)}</div>
                  <div class="small muted" id="timerKet">${_timerSisa === 0 ? 'Kapten Istirahat!' : _timerJalan ? 'Sedang menghitung…' : 'Siap lepas gadget'}</div>
                </div>
              </div>
              <div class="row">
                ${[2, 5, 10, 15].map(m => `<button class="btn sm pill" data-preset="${m * 60}">${m} Menit</button>`).join('')}
              </div>
              <div class="row">
                <button class="btn primary" id="btnTimerGo">${_timerJalan ? 'Jeda Timer' : 'Mulai Timer'}</button>
                <button class="btn" id="btnTimerReset">Ulang</button>
              </div>
              <p class="small muted" style="max-width:46ch">Biarkan layar ini yang jadi "pemberi aturan" saat waktu gadget habis, sehingga Ibu tidak perlu memarahi atau merampas HP anak.</p>
            </div>

            <div class="card stack-sm">
              <div class="between">
                <h3>Papan 5 Misi Mandiri ${esc(anak.nama_panggilan)}</h3>
                <span class="small muted">Biarkan si kecil menekan sendiri kartunya!</span>
              </div>
              <div class="stack-sm" id="daftarMisi">
                ${RUTINITAS_ITEM.map((it, idx) => {
                  const ok = !!rut[it.k];
                  return `<div class="misi-card ${ok ? 'done' : ''}" data-rut="${it.k}" role="button" tabindex="0">
                    <div><b>${idx + 1}. ${it.judul}</b><div class="small muted">${it.sub}</div></div>
                    <div class="misi-btn-chk">${ok ? ic('check') : ic('star', 'sm')}</div>
                  </div>`;
                }).join('')}
              </div>
            </div>
          </div>

          <aside class="stack">
            <div class="card stack-sm">
              <div class="between"><h4>Tiket Hadiah Akhir Pekan</h4><span class="badge gold tabular">${punyaBintang}/${targetBintang}</span></div>
              <div style="font-weight:700;color:var(--primary)">${ic('gift', 'sm')} ${esc(anak.target_hadiah_teks || 'Tiket Pilih Menu Sarapan Minggu')}</div>
              <div class="prog-bar"><i style="width:${pct}%"></i></div>
              <p class="small muted">Hadiah non-materi merekatkan ikatan keluarga tanpa menguras dompet Ibu.</p>
              <button class="btn accent full" id="btnTukarHadiah" ${punyaBintang < targetBintang ? 'disabled' : ''}>${punyaBintang >= targetBintang ? 'Tukar Tiket Hadiah Sekarang!' : 'Butuh ' + (targetBintang - punyaBintang) + ' Bintang Lagi'}</button>
            </div>

            <div class="card stack-sm">
              <h4>Lanjut Misi 10 Menit</h4>
              <p class="small muted">Selesai mandi &amp; makan? Buka 1 misi kuis visual + obrolan <i>Pillow Talk</i> tanpa print.</p>
              <a class="btn primary full" href="#/belajar">${ic('book', 'sm')} Mulai Belajar 10 Menit</a>
            </div>

            <div class="card sand stack-sm">
              <h4>Pengingat Subuh Besok</h4>
              <p class="small muted">Cek lauk apa yang perlu diturunkan dari <i>freezer</i> ke <i>chiller</i> pukul 20.00 malam ini.</p>
              <a class="btn outline full" href="#/bekal">${ic('utensils', 'sm')} Buka Dapur Subuh 15m</a>
            </div>
          </aside>
        </div>`}
      </div>`;

      ctx.el.querySelectorAll('[data-pilih-anak]').forEach(b => b.onclick = () => {
        _anakDipilih = b.dataset.pilihAnak;
        Router.muatUlang();
      });
      ctx.el.querySelectorAll('[data-tambah-anak]').forEach(b => b.onclick = () => bukaModalAnak());

      if (!anak) return;

      // Timer Kapten Waktu
      const updateTimerUI = () => {
        const ang = ctx.el.querySelector('#timerAngka'), ket = ctx.el.querySelector('#timerKet'), ring = ctx.el.querySelector('#timerRing'), btn = ctx.el.querySelector('#btnTimerGo');
        if (!ang) { clearInterval(_timerId); _timerJalan = false; return; }
        ang.textContent = fmtTimer(_timerSisa);
        ket.textContent = _timerSisa === 0 ? 'Kapten Roket Istirahat! Yuk Mandi!' : _timerJalan ? 'Sedang menghitung…' : 'Siap lepas gadget';
        ring.classList.toggle('warn', _timerSisa > 0 && _timerSisa <= 120 && _timerJalan);
        ring.classList.toggle('done', _timerSisa === 0);
        if (btn) btn.textContent = _timerJalan ? 'Jeda Timer' : 'Mulai Timer';
      };

      ctx.el.querySelectorAll('[data-preset]').forEach(b => b.onclick = () => {
        clearInterval(_timerId); _timerJalan = false; _timerSisa = Number(b.dataset.preset); updateTimerUI();
      });
      const btnGo = ctx.el.querySelector('#btnTimerGo');
      if (btnGo) btnGo.onclick = () => {
        if (_timerJalan) { clearInterval(_timerId); _timerJalan = false; updateTimerUI(); return; }
        if (_timerSisa <= 0) _timerSisa = 300;
        _timerJalan = true; updateTimerUI();
        _timerId = setInterval(async () => {
          _timerSisa = Math.max(0, _timerSisa - 1);
          if (_timerSisa === 120 || _timerSisa === 60) bunyiLembut(440);
          if (_timerSisa === 0) {
            clearInterval(_timerId); _timerJalan = false;
            bunyiLembut(659.25); setTimeout(() => bunyiLembut(783.99), 220);
            UI.toast('Waktu Kapten Roket habis! +1 Bintang transisi tenang!', 'ok');
            try { await T('misi.simpan', { anakId: anak.id, timerSelesai: true, rutinitas: rut }, { diam: true }); } catch (e) { }
          }
          updateTimerUI();
        }, 1000);
      };
      const btnRes = ctx.el.querySelector('#btnTimerReset');
      if (btnRes) btnRes.onclick = () => { clearInterval(_timerId); _timerJalan = false; _timerSisa = 300; updateTimerUI(); };

      // Optimistic UI Checklist 5 Misi Mandiri
      ctx.el.querySelectorAll('[data-rut]').forEach(card => card.onclick = async () => {
        const k = card.dataset.rut;
        rut[k] = !rut[k];
        card.classList.toggle('done', rut[k]);
        card.querySelector('.misi-btn-chk').innerHTML = rut[k] ? ic('check') : ic('star', 'sm');
        if (rut[k]) bunyiLembut(587.33);
        try {
          const r = await T('misi.simpan', { anakId: anak.id, rutinitas: rut }, { diam: true });
          const bb = ctx.el.querySelector('#badgeBintang');
          if (bb && r && r.totalBintang != null) bb.innerHTML = ic('star', 'sm') + ' ' + r.totalBintang + ' Bintang';
        } catch (e) {
          if (e.code === 'TRIAL_EXPIRED') bukaModalAktivasi();
          else UI.toast(e.message, 'bad');
        }
      });

      const btnTukar = ctx.el.querySelector('#btnTukarHadiah');
      if (btnTukar) btnTukar.onclick = async () => {
        try {
          const r = await T('hadiah.tukar', { anakId: anak.id }, { sesudah: [['ibu.dashboard', { anakId: anak.id }]] });
          bunyiLembut(783.99);
          UI.toast(r.hadiah + ' berhasil ditukar!', 'ok');
          Router.muatUlang();
        } catch (e) { UI.toast(e.message, 'bad'); }
      };
    });
  }

  function bukaModalAnak() {
    const m = UI.modal({
      judul: 'Tambah Profil Anak (Usia 3–10 Tahun)',
      isi: `<form id="fAnak" class="stack-sm">
        <div class="field"><label>Nama Panggilan Anak</label><input class="input" name="namaPanggilan" required placeholder="mis. Adik Nara"></div>
        <div class="field"><label>Usia (Tahun)</label><input class="input" name="usiaTahun" type="number" min="3" max="10" value="5" required></div>
        <div class="field"><label>Target Hadiah Akhir Pekan (Non-Materi)</label><input class="input" name="targetHadiah" value="Tiket Kemah Selimut Ruang Tamu"></div>
        <button class="btn primary full" type="submit">Simpan Profil Anak</button>
      </form>`
    });
    m.el.querySelector('#fAnak').onsubmit = async e => {
      e.preventDefault();
      const fd = Object.fromEntries(new FormData(e.target).entries());
      try {
        await T('anak.simpan', fd, { sesudah: [['auth.boot', {}], ['ibu.dashboard', {}]] });
        m.tutup(); UI.toast('Profil anak ditambahkan!', 'ok'); Router.muatUlang();
      } catch (ex) { UI.toast(ex.message, 'bad'); }
    };
  }

  // =====================================================================
  // 2. MISI BELAJAR 10 MENIT TANPA PRINT + PILLOW TALK (#/belajar)
  // =====================================================================
  let _indeksMisi = 0;
  function renderBelajar(ctx) {
    const anakList = (Sesi.boot && Sesi.boot.anak) || [];
    const anak = anakList.find(a => a.id === _anakDipilih) || anakList[0] || { id: '', nama_panggilan: 'Si Kecil', usia_tahun: 7, kelompok_usia: 'SD_AWAL' };
    return Q('belajar.harian', { kelompokUsia: anak.kelompok_usia, indeks: _indeksMisi }).then(d => {
      if (ctx.basi()) return;
      let misi = d.misi;
      const skrip = d.skripPenenang || [];
      let soalIdx = 0, skor = 0;

      function gambarMisi() {
        const soalList = (misi && misi.soal) || [];
        const s = soalList[soalIdx];
        ctx.el.innerHTML = `
        <div class="stack" style="max-width:780px">
          <div class="between">
            <div>
              <div class="row"><span class="badge info">${esc(anak.kelompok_usia.replace('_', ' '))} · ${anak.usia_tahun} Thn</span><span class="badge sand">10 Menit · Tanpa Print · Bebas Iklan</span></div>
              <h2 style="margin-top:6px">${esc((misi && misi.judul) || 'Misi Hari Ini')}</h2>
            </div>
            <div class="row">
              <button class="btn sm" id="btnGantiMisi">${ic('refresh', 'sm')} Ganti Topik</button>
              <button class="btn sm outline" id="btnAiMisi">${ic('sparkles', 'sm')} Buat Misi AI</button>
            </div>
          </div>

          <div class="card stack">
            <p class="muted">${esc((misi && misi.instruksi_singkat) || '')}</p>
            ${s ? `
              <div class="small muted tabular">Pertanyaan ${soalIdx + 1} dari ${soalList.length}</div>
              <h3 style="font-size:20px">${esc(s.tanya)}</h3>
              <div class="stack-sm">
                ${(s.opsi || []).map((op, i) => `<button class="opsi-kuis" data-opsi="${i}">${String.fromCharCode(65 + i)}. ${esc(op)}</button>`).join('')}
              </div>
            ` : `
              <div class="card" style="background:var(--ok-bg);color:var(--ok-ink);text-align:center">
                <h3>Hore! Semua tantangan selesai!</h3>
                <p>Skor kebersamaan malam ini: <b>${skor} / ${soalList.length}</b>. Lanjut ke Pillow Talk di bawah ya!</p>
              </div>
            `}
          </div>

          <div class="card sand stack-sm">
            <span class="badge gold" style="justify-self:start">${ic('heart', 'sm')} Pillow Talk Sebelum Tidur (Hapus Mom Guilt)</span>
            <p style="font-size:18px;font-weight:600">"${esc((misi && misi.pillow_talk_tanya) || 'Hal apa yang paling bikin kamu senang hari ini?')}"</p>
            <p class="small muted"><b>Kalimat Afirmasi untuk diucapkan Ibu:</b> ${esc((misi && misi.kalimat_afirmasi) || 'Ibu bangga sekali sama kamu hari ini!')}</p>
            <button class="btn accent" id="btnSelesaiBelajar">${ic('star', 'sm')} Selesai &amp; Simpan +3 Bintang Malam Ini</button>
          </div>
        </div>
        <button class="fab-tenang" id="btnTenang">${ic('heart', 'sm')} Ibu Hampir Meledak? (30d)</button>`;

        ctx.el.querySelectorAll('[data-opsi]').forEach(b => b.onclick = () => {
          const i = Number(b.dataset.opsi), benar = i === Number(s.jawaban);
          b.classList.add(benar ? 'benar' : 'salah');
          if (benar) { skor++; bunyiLembut(659.25); UI.toast('Hebat! Jawaban tepat!', 'ok'); }
          else { UI.toast('Hampir tepat! Tidak apa-apa, yuk coba atau lanjut!', 'info'); }
          setTimeout(() => { soalIdx++; gambarMisi(); }, 650);
        });

        ctx.el.querySelector('#btnGantiMisi').onclick = () => { _indeksMisi++; Router.muatUlang(); };
        ctx.el.querySelector('#btnSelesaiBelajar').onclick = async (e) => {
          e.currentTarget.disabled = true;
          try {
            await T('misi.simpan', { anakId: anak.id, belajarSelesai: true, pillowTalkSelesai: true, misiBelajarId: misi ? misi.id : '' });
            bunyiLembut(783.99);
            UI.toast('Misi belajar & Pillow Talk tersimpan (+3 Bintang)! Selamat istirahat, Bunda hebat.', 'ok');
          } catch (ex) { UI.toast(ex.message, 'bad'); }
          finally { e.currentTarget.disabled = false; }
        };
        ctx.el.querySelector('#btnTenang').onclick = () => bukaDrawerTenang(skrip);
        ctx.el.querySelector('#btnAiMisi').onclick = () => {
          const m = UI.modal({
            judul: 'Asisten AI: Buat Misi 10 Menit Personal',
            isi: `<form id="fAiMisi" class="stack-sm">
              <div class="field"><label>Minat / Kesukaan Anak Saat Ini</label><input class="input" name="minat" placeholder="mis. Dinosaurus, Kereta Api, Kucing" required></div>
              <button class="btn primary full" type="submit">${ic('sparkles', 'sm')} Buatkan Misi Sekarang</button>
            </form>`
          });
          m.el.querySelector('#fAiMisi').onsubmit = async e => {
            e.preventDefault();
            const minat = e.target.minat.value;
            m.tutup();
            UI.toast('Menyusun misi personal…', 'info');
            try {
              const r = await API.panggil('ai.saranIbu', { jenis: 'misi', usia: anak.usia_tahun, minat });
              const h = r.hasil;
              misi = { id: 'AI-CUSTOM', judul: h.judul, instruksi_singkat: h.instruksi, soal: h.soal || [], pillow_talk_tanya: h.pillow_talk, kalimat_afirmasi: h.afirmasi };
              soalIdx = 0; skor = 0; gambarMisi();
              UI.toast('Misi personal siap (' + r.penyedia + ')!', 'ok');
            } catch (ex) { UI.toast(ex.message, 'warn'); }
          };
        };
      }
      gambarMisi();
    });
  }

  function bukaDrawerTenang(skrip) {
    UI.modal({
      judul: 'Tarik Napas 30 Detik — Bunda Tidak Sendirian',
      isi: `<div class="stack-sm">
        <div class="lingkar-napas">Tarik · Hembus</div>
        <p class="small muted" style="text-align:center">Tarik napas 4 detik, tahan 2 detik, hembuskan pelan 4 detik. Baca 1 kalimat pengganti bentakan di bawah ini:</p>
        <div class="stack-sm" style="max-height:46vh;overflow-y:auto">
          ${skrip.map(s => `<div class="card sand" style="padding:12px"><span class="badge info">${esc(s.kat)}</span><div style="font-weight:700;margin:4px 0">${esc(s.judul)}</div><p class="small">${esc(s.teks)}</p></div>`).join('')}
        </div>
      </div>`
    });
  }

  // =====================================================================
  // 3. DAPUR SUBUH: GENERATOR BEKAL 15 MENIT ANTI-GTM (#/bekal)
  // =====================================================================
  function renderBekal(ctx) {
    return Q('bekal.katalog', {}).then(katalog => {
      if (ctx.basi()) return;
      const safeSet = new Set(['AYAM', 'TELUR', 'KEJU_TAHU', 'DAGING', 'IKAN']);
      let jadwal = katalog.slice(0, 5);
      const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

      function susunUlang() {
        const cocok = katalog.filter(k => safeSet.has(k.tag_protein));
        const pool = cocok.length ? cocok : katalog;
        jadwal = HARI.map((_, i) => pool[(i + Math.floor(Math.random() * pool.length)) % pool.length]);
        gambar();
      }

      function gambar() {
        const daftarBelanja = [...new Set(jadwal.flatMap(j => j.bahan || []))];
        const menuBesok = jadwal[0] || {};
        ctx.el.innerHTML = `
        <div class="stack">
          <div class="between">
            <div><h2>Dapur Subuh: Bekal 15 Menit Anti-GTM</h2><p class="small muted">Pilih makanan aman (<i>Safe Food</i>) anak picky eater → jadwal 5 hari + pengingat thawing malam.</p></div>
            <div class="row">
              <button class="btn sm outline" id="btnAiBekal">${ic('sparkles', 'sm')} Ide AI Isi Kulkas</button>
              <button class="btn sm primary" id="btnSimpanBekal">Simpan Jadwal</button>
            </div>
          </div>

          <div class="card stack-sm">
            <b>Filter Safe Food (Pasti Dimakan Si Kecil):</b>
            <div class="row">
              ${[['AYAM', 'Ayam'], ['TELUR', 'Telur'], ['KEJU_TAHU', 'Keju & Tahu'], ['DAGING', 'Daging Sapi'], ['IKAN', 'Ikan Tanpa Duri']].map(([k, lbl]) =>
                `<button class="chip-anak ${safeSet.has(k) ? 'active' : ''}" data-sf="${k}">${lbl}</button>`
              ).join('')}
              <button class="btn sm accent" id="btnAcakBekal">${ic('refresh', 'sm')} Susun Menu 5 Hari</button>
            </div>
          </div>

          <div class="card" style="background:var(--warn-bg);border-color:var(--gold);color:var(--warn-ink)">
            <b>⏰ Pengingat Jam 20.00 Malam Ini (Thawing):</b>
            <p style="margin-top:4px">${esc(menuBesok.persiapan_malam_thawing || 'Turunkan stok protein dari freezer ke chiller malam ini.')}</p>
          </div>

          <div class="grid-3">
            ${jadwal.map((m, i) => `
              <div class="card hoverable stack-sm">
                <div class="between"><span class="badge sand">${HARI[i]}</span><span class="badge ok tabular">${m.estimasi_menit} Menit</span></div>
                <h3 style="font-size:17px">${esc(m.nama_menu)}</h3>
                <p class="small muted">${esc(m.langkah_masak_singkat)}</p>
                <div class="small" style="color:var(--primary)"><b>Tips Anti-GTM:</b> ${esc(m.tips_anti_gtm)}</div>
              </div>`).join('')}
          </div>

          <div class="card stack-sm">
            <div class="between">
              <h3>Daftar Belanja Mingguan Otomatis (${daftarBelanja.length} Item)</h3>
              <div class="row no-print">
                <button class="btn sm primary" id="btnWaBelanja">${ic('send', 'sm')} Kirim ke WhatsApp</button>
                <button class="btn sm" onclick="window.print()">${ic('download', 'sm')} Cetak PDF Dapur</button>
              </div>
            </div>
            <div class="grid-2 small">${daftarBelanja.map(b => `<div>• ${esc(b)}</div>`).join('')}</div>
          </div>
        </div>`;

        ctx.el.querySelectorAll('[data-sf]').forEach(b => b.onclick = () => {
          const k = b.dataset.sf;
          if (safeSet.has(k) && safeSet.size > 1) safeSet.delete(k); else safeSet.add(k);
          susunUlang();
        });
        ctx.el.querySelector('#btnAcakBekal').onclick = susunUlang;
        ctx.el.querySelector('#btnSimpanBekal').onclick = async () => {
          try { await T('bekal.simpan', { jadwal, belanja: daftarBelanja }); UI.toast('Jadwal bekal 5 hari tersimpan!', 'ok'); }
          catch (e) { UI.toast(e.message, 'bad'); }
        };
        ctx.el.querySelector('#btnWaBelanja').onclick = () => {
          const teks = '*Daftar Belanja Bekal 15 Menit (TenangDiRumah)*\n\n' + jadwal.map((m, i) => HARI[i] + ': ' + m.nama_menu).join('\n') + '\n\n*Bahan:*\n- ' + daftarBelanja.join('\n- ');
          window.open('https://wa.me/?text=' + encodeURIComponent(teks), '_blank', 'noopener');
        };
        ctx.el.querySelector('#btnAiBekal').onclick = () => {
          const m = UI.modal({
            judul: 'Asisten AI: Bekal 15 Menit dari Isi Kulkas',
            isi: `<form id="fAiB" class="stack-sm">
              <div class="field"><label>Bahan yang Tersedia di Kulkas Sekarang</label><input class="input" name="bahan" placeholder="mis. telur, keju, wortel, sosis" required></div>
              <button class="btn primary full" type="submit">${ic('sparkles', 'sm')} Carikan Ide 15 Menit</button>
            </form>`
          });
          m.el.querySelector('#fAiB').onsubmit = async e => {
            e.preventDefault(); const bahan = e.target.bahan.value; m.tutup();
            UI.toast('Meracik resep kilat…', 'info');
            try {
              const r = await API.panggil('ai.saranIbu', { jenis: 'bekal', bahan });
              const h = r.hasil;
              UI.modal({ judul: h.nama_menu + ' (' + h.estimasi_menit + ' Menit)', isi: `<div class="stack-sm"><span class="badge ok">Oleh ${esc(r.penyedia)}</span><p><b>Thawing Malam:</b> ${esc(h.persiapan_malam_thawing)}</p><ol style="padding-left:18px;margin:0">${(h.langkah || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="small muted"><b>Tips Anti-GTM:</b> ${esc(h.tips_anti_gtm)}</p></div>` });
            } catch (ex) { UI.toast(ex.message, 'warn'); }
          };
        };
      }
      gambar();
    });
  }

  // =====================================================================
  // 4. PAPAN RUMAH (SOP PENGASUH), LAPORAN SVG, STORY PNG & LISENSI (#/rumah)
  // =====================================================================
  function renderRumah(ctx) {
    return Promise.all([Q('ibu.dashboard', { anakId: _anakDipilih }), Q('laporan.mingguan', { anakId: _anakDipilih })]).then(([dash, lap]) => {
      if (ctx.basi()) return;
      const sop = dash.sop || {};
      const tokenSop = (Sesi.me && Sesi.me.tokenSop) || 'sop_demo_rina';
      const linkSop = location.origin + location.pathname + '#/sop?t=' + tokenSop;
      const hari7 = (lap && lap.hari7) || [];
      const maksB = Math.max(8, ...hari7.map(h => h.bintang));

      ctx.el.innerHTML = `
      <div class="stack">
        <div class="between">
          <div><h2>Laporan Mingguan &amp; Papan SOP Rumah</h2><p class="small muted">Pantau progres mandiri si kecil, unduh kartu IG Story, dan atur SOP untuk pengasuh/ayah.</p></div>
          <div class="row no-print">
            <button class="btn sm accent" id="btnStoryPng">${ic('download', 'sm')} Unduh Kartu Story (PNG)</button>
            <button class="btn sm" onclick="window.print()">Cetak PDF Kulkas</button>
          </div>
        </div>

        <div class="grid-3">
          <div class="card"><div class="small muted">Total Bintang Anak</div><div class="price-big tabular" style="color:var(--gold)">${(lap && lap.totalBintang) || 0} ★</div></div>
          <div class="card"><div class="small muted">Malam Tenang (7 Hari)</div><div class="price-big tabular">${(lap && lap.malamTenang) || 0} Malam</div></div>
          <div class="card"><div class="small muted">Waktu &amp; Emosi Dihemat</div><div class="price-big tabular">${(lap && lap.menitDihemat) || 0} Mnt</div></div>
        </div>

        <div class="card stack-sm">
          <h3>Grafik Kemandirian 7 Hari Terakhir (${esc((lap.anak && lap.anak.nama_panggilan) || 'Si Kecil')})</h3>
          <svg viewBox="0 0 560 170" style="width:100%;height:auto;max-height:190px" role="img" aria-label="Grafik bintang 7 hari">
            ${hari7.map((h, i) => {
              const x = 28 + i * 76, bh = Math.max(8, Math.round((h.bintang / maksB) * 108)), y = 132 - bh;
              return `<g>
                <rect x="${x}" y="${y}" width="42" height="${bh}" rx="8" fill="${h.bintang >= 5 ? '#235D4E' : '#F4A261'}"/>
                <text x="${x + 21}" y="${y - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${h.bintang}</text>
                <text x="${x + 21}" y="154" text-anchor="middle" font-size="12" fill="#5C6460">${h.label}</text>
              </g>`;
            }).join('')}
          </svg>
        </div>

        <div class="grid-2">
          <form class="card stack-sm" id="fSop">
            <div class="between"><h3>Atur Papan SOP Pengasuh / Ayah</h3><span class="badge ok">Akses Link + PIN</span></div>
            <div class="field"><label>Pesan Ibu Hari Ini</label><input class="input" name="pesanHariIni" value="${esc(sop.pesan_hari_ini || '')}"></div>
            <div class="field"><label>Aturan Layar / Gadget</label><input class="input" name="aturanLayar" value="${esc(sop.aturan_layar_teks || '')}"></div>
            <div class="field"><label>Jadwal Makan &amp; Mandi</label><input class="input" name="jadwalMakan" value="${esc(sop.jadwal_makan_teks || '')}"></div>
            <div class="field"><label>Ganti PIN 4 Angka (kosongkan jika tetap)</label><input class="input mono" name="pinBaru" maxlength="4" pattern="\\d{4}" placeholder="mis. 1234"></div>
            <div class="row">
              <button class="btn primary" type="submit">Simpan SOP</button>
              <button class="btn accent" type="button" id="btnShareSop">${ic('send', 'sm')} Kirim Link ke WA</button>
              <button class="btn sm danger-soft" type="button" id="btnRotasiSop">Ganti Link Rahasia</button>
            </div>
            <div class="small muted">Link aktif: <code class="mono">${esc(linkSop)}</code></div>
          </form>

          <div class="card sand stack-sm">
            <h3>Status Paket &amp; Aktivasi Kode</h3>
            <p class="small">Paket saat ini: <b>${esc((Sesi.me && Sesi.me.paket) || 'TRIAL')}</b> (Aktif s.d. ${esc((Sesi.me && Sesi.me.aktifSampai) || '-')})</p>
            <div class="row">
              <button class="btn primary" id="btnAktifKode">${ic('key', 'sm')} Masukkan Kode Mayar/Lynk.id</button>
              <button class="btn sm ghost" id="btnKlaimGaransi">Klaim Garansi 7 Malam</button>
            </div>
            <p class="small muted">Sudah membeli paket Founding Moms Rp79.000 atau Lifetime Rp129.000? Tempel kode <code>TDR-XXXX-XXXX</code> di sini agar akses penuh langsung aktif.</p>
          </div>
        </div>
      </div>`;

      ctx.el.querySelector('#fSop').onsubmit = async e => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(e.target).entries());
        fd.seragam = sop.seragam || { Senin: 'Merah Putih', Selasa: 'Batik', Rabu: 'Olahraga', Kamis: 'Pramuka', Jumat: 'Muslim' };
        try { await T('sop.simpan', fd); UI.toast('SOP Rumah & PIN tersimpan!', 'ok'); } catch (ex) { UI.toast(ex.message, 'bad'); }
      };
      ctx.el.querySelector('#btnShareSop').onclick = () => {
        const t = 'Halo, ini link Papan SOP Harian anak hari ini:\n' + linkSop + '\nMasukkan PIN 4 angka yang sudah Ibu kirim ya. Terima kasih!';
        window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank', 'noopener');
      };
      ctx.el.querySelector('#btnRotasiSop').onclick = async () => {
        try { const r = await T('sop.rotasiToken', {}); if (Sesi.me) Sesi.me.tokenSop = r.tokenSop; UI.toast('Link rahasia lama dicabut!', 'ok'); Router.muatUlang(); } catch (e) { UI.toast(e.message, 'bad'); }
      };
      ctx.el.querySelector('#btnAktifKode').onclick = () => bukaModalAktivasi();
      ctx.el.querySelector('#btnKlaimGaransi').onclick = () => bukaModalGaransi();
      ctx.el.querySelector('#btnStoryPng').onclick = () => unduhKartuStory(lap);
    });
  }

  function unduhKartuStory(lap) {
    const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920;
    const g = cv.getContext('2d');
    g.fillStyle = '#FAF7F2'; g.fillRect(0, 0, 1080, 1920);
    g.fillStyle = '#235D4E'; g.fillRect(0, 0, 1080, 420);
    g.fillStyle = '#FFFFFF'; g.font = 'bold 54px sans-serif'; g.textAlign = 'center';
    g.fillText('TenangDiRumah', 540, 210);
    g.font = '36px sans-serif'; g.fillText('Laporan Malam Tenang Minggu Ini', 540, 290);
    g.fillStyle = '#FFFFFF'; g.fillRect(100, 500, 880, 920);
    g.fillStyle = '#1F2421'; g.font = 'bold 64px sans-serif';
    g.fillText((lap.anak && lap.anak.nama_panggilan) || 'Si Kecil Hebat', 540, 680);
    g.fillStyle = '#E76F51'; g.font = 'bold 140px sans-serif';
    g.fillText(((lap && lap.totalBintang) || 0) + ' ★', 540, 900);
    g.fillStyle = '#235D4E'; g.font = 'bold 46px sans-serif';
    g.fillText(((lap && lap.malamTenang) || 0) + ' Malam Mandiri Tanpa Drama!', 540, 1060);
    g.fillStyle = '#5C6460'; g.font = '34px sans-serif';
    g.fillText('15 menit tenang tiap malam bersama Ibu', 540, 1220);
    const a = document.createElement('a'); a.download = 'kartu-mandiri-tenangdirumah.png'; a.href = cv.toDataURL('image/png'); a.click();
    UI.toast('Kartu IG/WA Story PNG berhasil diunduh!', 'ok');
  }

  function bukaModalAktivasi() {
    const m = UI.modal({
      judul: 'Aktivasi Kode Lisensi Mayar / Lynk.id',
      isi: `<form id="fLic" class="stack-sm">
        <p class="small muted">Masukkan kode aktivasi yang Anda terima di email setelah pembayaran QRIS.${API.pakaiMock() ? ' (Demo: <code>TDR-DEMO-2026</code> atau <code>TDR-LIFE-2026</code>)' : ''}</p>
        <div class="field"><label>Kode Lisensi</label><input class="input mono" name="kode" placeholder="TDR-XXXX-XXXX" required></div>
        <button class="btn accent full" type="submit">Aktifkan Akses Penuh</button>
      </form>`
    });
    m.el.querySelector('#fLic').onsubmit = async e => {
      e.preventDefault();
      try {
        const r = await T('lisensi.klaim', { kode: e.target.kode.value }, { sesudah: [['auth.boot', {}]] });
        if (Sesi.me) { Sesi.me.paket = r.paket; Sesi.me.aktifSampai = r.aktifSampai; }
        m.tutup(); UI.toast('Paket ' + r.paket + ' aktif!', 'ok'); Router.muatUlang();
      } catch (ex) { UI.toast(ex.message, 'bad'); }
    };
  }

  function bukaModalGaransi() {
    const m = UI.modal({
      judul: 'Klaim Garansi "7 Malam Bebas Drama"',
      isi: `<form id="fGar" class="stack-sm">
        <p class="small muted">Berlaku hingga 7 hari sejak kode diaktifkan. Dana 100% dikembalikan maksimal 1x24 jam kerja.</p>
        <div class="field"><label>Alasan Singkat</label><input class="input" name="alasan" required placeholder="Ceritakan singkat agar kami bisa berbenah"></div>
        <div class="field"><label>Nomor Rekening / E-Wallet (GoPay/OVO/BCA/BRI)</label><input class="input" name="rekening" required placeholder="BCA 1234567890 a.n. Nama"></div>
        <button class="btn danger full" type="submit">Ajukan Pengembalian 100%</button>
      </form>`
    });
    m.el.querySelector('#fGar').onsubmit = async e => {
      e.preventDefault();
      const fd = Object.fromEntries(new FormData(e.target).entries());
      try { await T('garansi.ajukan', fd); m.tutup(); UI.toast('Pengajuan Garansi 7 Malam diterima!', 'ok'); }
      catch (ex) { UI.toast(ex.message, 'bad'); }
    };
  }

  global.HalamanIbu = { renderMalam, renderBelajar, renderBekal, renderRumah };
})(window);
