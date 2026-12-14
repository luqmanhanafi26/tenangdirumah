/* =====================================================================
   ai-setup.js — Modul Setup API AI (skill: setup-ai-api)
   Komponen mandiri: urutan prioritas ↑↓, kunci tersamar, dropdown model
   (rekomendasi + daftar langsung /models + ketik manual), uji otomatis.
   ===================================================================== */
(function (global) {
  'use strict';

  const GAYA = `
.ais{--ais-card:var(--card,#FFFFFF);--ais-sub:var(--subtle,#F2ECE1);--ais-ink:var(--ink,#1F2421);--ais-mut:var(--ink-2,#5C6460);--ais-line:var(--line,#E4DDD0);
 --ais-acc:var(--yellow,#FFD166);--ais-acc-soft:var(--yellow-soft,#FFF8E1);--ais-ok:var(--ok,#235D4E);--ais-ok-ink:var(--ok-ink,#166534);--ais-ok-soft:var(--ok-bg,#DCFCE7);
 --ais-bad-ink:var(--bad-ink,#991B1B);--ais-bad-soft:var(--bad-bg,#FEE2E2);--ais-warn-ink:var(--warn-ink,#854D0E);--ais-warn-soft:var(--warn-bg,#FEF9C3);
 --ais-blue-ink:var(--info-ink,#1D4ED8);--ais-blue-soft:var(--info-bg,#DBEAFE);--ais-r:var(--r-card,16px);--ais-sh:var(--sh1,0 2px 10px rgba(31,36,33,.06));
 color:var(--ais-ink);font:inherit;display:grid;gap:14px}
.ais *{box-sizing:border-box;min-width:0}
.ais-info{display:flex;gap:12px;padding:14px 16px;border-radius:16px;background:var(--ais-blue-soft);color:var(--ais-blue-ink);font-size:13.5px;line-height:1.5}
.ais-info b{display:block;margin-bottom:2px}.ais-info p{margin:0}
.ais-card{background:var(--ais-card);border:1.5px solid var(--ais-line);border-radius:var(--ais-r);box-shadow:var(--ais-sh);padding:16px;display:grid;grid-template-columns:auto minmax(0,1fr) minmax(220px,280px);gap:14px;align-items:start}
.ais-card.mati{opacity:.72}
.ais-urut{display:grid;gap:6px}
.ais-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:38px;padding:0 14px;border-radius:999px;border:1.5px solid var(--ais-line);background:var(--ais-card);color:var(--ais-ink);font:inherit;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap;text-decoration:none}
.ais-btn:hover{border-color:var(--ais-ink)}.ais-btn:disabled{opacity:.4;cursor:not-allowed}
.ais-btn.gelap{background:var(--ais-ok);border-color:var(--ais-ok);color:#fff}.ais-btn.bahaya{color:var(--ais-bad-ink);border-color:var(--ais-bad-soft);background:var(--ais-bad-soft)}
.ais-btn.ikon{width:38px;padding:0}.ais-btn.kecil{height:34px;padding:0 12px;font-size:12.5px}.ais-btn.ikon.kecil{width:34px}
.ais-baris{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.ais-nama{font-size:16px;font-weight:700}
.ais-chip{display:inline-flex;align-items:center;height:24px;padding:0 10px;border-radius:999px;font-size:11.5px;font-weight:600;background:var(--ais-sub);color:var(--ais-mut);white-space:nowrap}
.ais-chip.gelap{background:var(--ais-ok);color:#fff}.ais-chip.ok{background:var(--ais-ok-soft);color:var(--ais-ok-ink)}.ais-chip.bad{background:var(--ais-bad-soft);color:var(--ais-bad-ink)}.ais-chip.warn{background:var(--ais-warn-soft);color:var(--ais-warn-ink)}
.ais-model{margin-top:10px;display:grid;gap:6px}
.ais-label{font-size:12.5px;font-weight:600;color:var(--ais-mut)}
.ais-pilih{display:flex;gap:8px;align-items:center}
.ais-select,.ais-input{width:100%;height:42px;border-radius:12px;border:1.5px solid var(--ais-line);background:var(--ais-card);color:var(--ais-ink);font:inherit;font-size:13.5px;padding:0 12px;outline:none}
.ais-select{font-family:var(--f-mono,monospace);font-size:12.5px}
.ais-input.mono{font-family:var(--f-mono,monospace);font-size:12.5px}
.ais-ket{font-size:12px;color:var(--ais-mut);line-height:1.45}.ais-ket.ok{color:var(--ais-ok-ink)}.ais-ket.bad{color:var(--ais-bad-ink)}
.ais-stat{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:10px;font-size:12px;color:var(--ais-mut)}.ais-stat b{color:var(--ais-ink)}
.ais-err{font-size:12px;color:var(--ais-bad-ink);margin-top:4px;overflow-wrap:anywhere}
.ais-sisi{display:grid;gap:8px}
.ais-tautan{font-size:12px;color:var(--ais-blue-ink);text-decoration:none;font-weight:600}.ais-tautan:hover{text-decoration:underline}
.ais-switch{position:relative;display:inline-block;width:46px;height:26px;flex-shrink:0}.ais-switch input{opacity:0;width:0;height:0}
.ais-switch span{position:absolute;inset:0;background:var(--ais-line);border-radius:99px;transition:.2s;cursor:pointer}
.ais-switch span:before{content:'';position:absolute;width:20px;height:20px;left:3px;top:3px;background:#fff;border-radius:50%;transition:.2s}
.ais-switch input:checked+span{background:var(--ais-ok)}.ais-switch input:checked+span:before{transform:translateX(20px)}
.ais-grow{flex:1}.ais-kaki{display:flex;justify-content:flex-end}
@media (max-width:820px){.ais-card{grid-template-columns:auto minmax(0,1fr)}.ais-sisi{grid-column:1/-1}}
@media (max-width:480px){.ais-card{grid-template-columns:minmax(0,1fr)}.ais-urut{display:flex;order:-1}}
`;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const IKON = { naik: '↑', turun: '↓', uji: '⚡', ubah: '✎', hapus: '🗑', tambah: '+', muat: '↻', tautan: '↗', info: 'ℹ' };

  function pasangCss() {
    if (document.getElementById('ais-css')) return;
    const s = document.createElement('style'); s.id = 'ais-css'; s.textContent = GAYA; document.head.appendChild(s);
  }

  function pasang(el, opsi) {
    pasangCss();
    const o = Object.assign({ toast: (m) => alert(m), ikon: n => IKON[n] || '', saatBerubah: () => { } }, opsi || {});
    const hasil = (r, okP) => { o.toast(r && r.success ? (r.message || okP || 'Tersimpan.') : ((r && r.message) || 'Gagal.'), r && r.success ? 'ok' : 'bad'); return !!(r && r.success); };
    const sibuk = async (btn, fn) => { const h = btn.innerHTML; btn.disabled = true; btn.innerHTML = '…'; try { return await fn(); } finally { btn.disabled = false; btn.innerHTML = h; } };
    let list = [], kat = { preset: {}, urutan: [], kebutuhan: 'teks' };
    const MODEL = {};
    el.classList.add('ais');

    async function muat() {
      el.innerHTML = '<div class="ais-ket">Memuat penyedia AI…</div>';
      const [a, b] = await Promise.all([o.api('ai.list', {}, { fresh: true }), o.api('ai.katalog', {})]);
      if (!a.success) { el.innerHTML = `<div class="ais-err">${esc(a.message)}</div>`; return; }
      list = a.data || []; if (b.success) kat = b.data || kat;
      gambar();
    }
    const p_ = id => list.find(x => x.id === id);
    const rek = p => ((kat.preset[p.preset] || {}).model || []);

    function opsiModel(p) {
      const m = MODEL[p.id] || {}, r = rek(p), ids = new Set(r.map(x => x.id));
      const semua = (m.langsung || []).filter(x => !ids.has(x.id));
      let h = '';
      if (!r.concat(m.langsung || []).some(x => x.id === p.model)) h += `<optgroup label="Dipakai sekarang"><option value="${esc(p.model)}" selected>${esc(p.model)}</option></optgroup>`;
      if (r.length) h += `<optgroup label="Rekomendasi">${r.map(x => `<option value="${esc(x.id)}" ${x.id === p.model ? 'selected' : ''}>${esc(x.id + (x.ket ? ' — ' + x.ket : ''))}</option>`).join('')}</optgroup>`;
      if (semua.length) h += `<optgroup label="Model dari ${esc(p.penyedia)} (${semua.length})">${semua.map(x => `<option value="${esc(x.id)}" ${x.id === p.model ? 'selected' : ''}>${esc(x.id)}</option>`).join('')}</optgroup>`;
      return h + '<optgroup label="Lainnya"><option value="__lain__">✎ Ketik ID model lain…</option></optgroup>';
    }

    function kartu(p, i) {
      return `<div class="ais-card ${p.aktif ? '' : 'mati'}" data-kartu="${esc(p.id)}">
        <div class="ais-urut">
          <button class="ais-btn ikon kecil" data-naik="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Naikkan prioritas">${o.ikon('naik')}</button>
          <button class="ais-btn ikon kecil" data-turun="${i}" ${i === list.length - 1 ? 'disabled' : ''} aria-label="Turunkan prioritas">${o.ikon('turun')}</button>
        </div>
        <div>
          <div class="ais-baris"><span class="ais-chip gelap">#${i + 1}</span><span class="ais-nama">${esc(p.penyedia)}</span>${p.punyaKunci ? '<span class="ais-chip ok">kunci tersimpan</span>' : '<span class="ais-chip bad">kunci belum diisi</span>'}${p.aktif ? '' : '<span class="ais-chip">nonaktif</span>'}</div>
          <div class="ais-model">
            <label class="ais-label">Model AI · ${esc(p.jenis === 'gemini' ? 'Gemini API' : 'OpenAI-compatible')}</label>
            <div class="ais-pilih"><select class="ais-select" data-model="${esc(p.id)}">${opsiModel(p)}</select><button class="ais-btn ikon" data-muat="${esc(p.id)}" title="Muat ulang daftar model">${o.ikon('muat')}</button></div>
            <div class="ais-baris" data-lain="${esc(p.id)}" hidden><input class="ais-input mono ais-grow" placeholder="Ketik ID model persis…"><button class="ais-btn kecil gelap" data-pakai="${esc(p.id)}">Pakai</button></div>
            <div class="ais-ket" data-ket="${esc(p.id)}">${esc(p.batas || 'Pilih model lalu tekan Uji untuk memastikan koneksi.')}</div>
          </div>
          <div class="ais-stat"><span>Hari ini: <b>${p.hariIni || 0}</b></span><span>Berhasil: ${p.berhasil || 0}</span><span>Gagal: ${p.gagal || 0}</span></div>
        </div>
        <div class="ais-sisi">
          <div class="ais-baris" style="flex-wrap:nowrap"><input class="ais-input" type="password" data-kunci="${esc(p.id)}" placeholder="${p.punyaKunci ? esc(p.kunci) + ' (isi ganti)' : 'Tempel kunci API'}" autocomplete="off"><button class="ais-btn kecil gelap" data-simpankunci="${esc(p.id)}">Simpan</button></div>
          ${p.kunciUrl ? `<a class="ais-tautan" href="${esc(p.kunciUrl)}" target="_blank" rel="noopener">Dapatkan kunci API ${esc(p.penyedia)} ${o.ikon('tautan')}</a>` : ''}
          <div class="ais-baris"><span class="ais-ket ais-grow">Aktif</span><label class="ais-switch"><input type="checkbox" data-aktif="${esc(p.id)}" ${p.aktif ? 'checked' : ''}><span></span></label><button class="ais-btn kecil" data-uji="${esc(p.id)}">${o.ikon('uji')} Uji</button></div>
        </div>
      </div>`;
    }

    function gambar() {
      el.innerHTML = `<div class="ais-info"><span>${o.ikon('info')}</span><div><b>Failover Otomatis Multi-Penyedia AI (Script Properties)</b><p>Digunakan untuk fitur Asisten AI Pembuat Misi Belajar Personal & Ide Bekal Isi Kulkas bagi Ibu. Kunci API hanya disimpan di Script Properties server dan tidak pernah muncul di Sheets maupun browser.</p></div></div>
        <div style="display:grid;gap:12px">${list.map(kartu).join('')}</div>`;
    }

    el.onclick = async e => {
      const n = e.target.closest('[data-naik]'), t = e.target.closest('[data-turun]');
      if (n || t) {
        const i = +(n || t).dataset[n ? 'naik' : 'turun'], j = n ? i - 1 : i + 1;
        [list[i], list[j]] = [list[j], list[i]]; gambar();
        hasil(await o.api('ai.simpan', { urutanIds: list.map(x => x.id) })); return;
      }
      const sk = e.target.closest('[data-simpankunci]');
      if (sk) {
        const id = sk.dataset.simpankunci, inp = el.querySelector(`[data-kunci="${CSS.escape(id)}"]`), v = inp.value.trim();
        if (!v) return o.toast('Tempel kunci API dulu.', 'warn');
        const r = await sibuk(sk, () => o.api('ai.kunci', { id, nilai: v })); inp.value = '';
        if (hasil(r)) { const p = p_(id); p.punyaKunci = true; p.kunci = (r.data && r.data.samar) || '••••'; gambar(); o.saatBerubah(); }
        return;
      }
      const mu = e.target.closest('[data-muat]');
      if (mu) {
        const id = mu.dataset.muat, r = await sibuk(mu, () => o.api('ai.model', { id, muat: true, segar: true }));
        if (r.success) { MODEL[id] = r.data; gambar(); o.toast('Daftar model dimuat.', 'ok'); } else o.toast(r.message, 'bad');
        return;
      }
      const pk = e.target.closest('[data-pakai]');
      if (pk) {
        const id = pk.dataset.pakai, v = el.querySelector(`[data-lain="${CSS.escape(id)}"] input`).value.trim();
        if (!v) return;
        const r = await o.api('ai.simpan', { id, hanyaModel: true, model: v });
        if (hasil(r)) { p_(id).model = v; gambar(); }
        return;
      }
      const u = e.target.closest('[data-uji]');
      if (u) { const r = await sibuk(u, () => o.api('ai.uji', { id: u.dataset.uji })); hasil(r); }
    };

    el.onchange = async e => {
      const s = e.target.closest('[data-model]');
      if (s) {
        const id = s.dataset.model, v = s.value;
        if (v === '__lain__') { el.querySelector(`[data-lain="${CSS.escape(id)}"]`).hidden = false; return; }
        const r = await o.api('ai.simpan', { id, hanyaModel: true, model: v });
        if (hasil(r)) { p_(id).model = v; if (p_(id).punyaKunci) { const u = await o.api('ai.uji', { id }); hasil(u); } }
        return;
      }
      const a = e.target.closest('[data-aktif]');
      if (a) {
        const p = p_(a.dataset.aktif);
        const r = await o.api('ai.simpan', { id: p.id, penyedia: p.penyedia, model: p.model, endpoint: p.endpoint, jenis: p.jenis, aktif: a.checked });
        if (hasil(r)) { p.aktif = a.checked; gambar(); } else a.checked = !a.checked;
      }
    };

    muat();
    return { muatUlang: muat };
  }

  global.AiSetup = { pasang, versi: '1.0.0' };
})(window);
