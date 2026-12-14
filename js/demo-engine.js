/* =====================================================================
   demo-engine.js — Mesin Simulasi Lokal Identik Server GAS (untuk Mode Demo)
   Memungkinkan seluruh fitur Ibu, Anak, Pengasuh PIN (1234), Admin, WA CRM,
   Migrasi Dry-Run, & Setup API AI langsung dicoba instan tanpa deploy server.
   ===================================================================== */
(function (global) {
  'use strict';
  const KEY = 'tdr_demo_db_v1';
  const today = () => new Date().toISOString().slice(0, 10);
  const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

  const SKRIP = [
    { kat: 'Lepas Gadget', judul: 'Saat Anak Ngamuk Minta Tambah Waktu HP', teks: '"Ibu tahu rasanya kesal ya waktu mainnya habis padahal lagi seru. Boleh sedih sebentar, tapi HP-nya tetap harus istirahat. Kita pelukan dulu atau langsung pencet bintang Kapten Waktu?"' },
    { kat: 'Lepas Gadget', judul: 'Saat Anak Melempar HP / Menghentak Kaki', teks: '"Ibu lihat tanganmu lagi marah sekali. Ibu di sini jagain kamu sampai tenang, tapi tangan tidak untuk melempar. Yuk tarik napas tiup balon bareng Ibu 3 kali."' },
    { kat: 'Mandi Sore', judul: 'Saat Anak Menolak Mandi Sore', teks: '"Kamu mau mandi jadi Kapten Busa pakai air hangat duluan, atau bawa 1 mainan bebeknya ikut mandi sekarang?"' },
    { kat: 'Belajar & PR', judul: 'Saat Anak Sulit Fokus / Salah Terus', teks: '"Tidak apa-apa salah, otak kita justru lagi olahraga biar makin kuat! Kita istirahat minum air putih 2 menit dulu, habis itu coba 1 soal lagi bareng Ibu."' },
    { kat: 'Belajar & PR', judul: 'Saat Emosi Ibu Hampir Meledak', teks: '"Sayang, kepala Ibu lagi capek sekali. Ibu mau minum air di dapur 2 menit biar tidak teriak ke kamu. Nanti Ibu balik lagi dengan suara lembut ya."' },
    { kat: 'Tidur Malam', judul: 'Saat Anak Susah Tidur & Minta Main Lagi', teks: '"Hari ini seru sekali ya! Mainannya juga butuh tidur biar besok kuat main lagi. Yuk cerita 1 hal paling lucu hari ini sambil Ibu usap punggungmu."' }
  ];

  function buatSeed() {
    const t0 = today();
    return {
      publik: {
        namaApp: 'TenangDiRumah', versi: '1.0.0', hargaCoret: 149000, hargaTahunan: 79000, hargaLifetime: 129000,
        linkTahunan: 'https://lynk.id/tenangdirumah/tahunan', linkLifetime: 'https://lynk.id/tenangdirumah/lifetime',
        waSupport: '6281234567890', kuotaTotal: 200, kuotaSisa: 43
      },
      users: [
        { id: 'USR-0001', email: 'rina@demo.id', nama_ibu: 'Rina Wijaya', no_wa: '081234567890', pass: '123456', role: 'IBU', paket: 'TRIAL', aktif_sampai: addDays(3), kode_lisensi: '', token_sop: 'sop_demo_rina', pin_sop: '1234', dibuat_pada: addDays(-2) + 'T10:00:00Z' },
        { id: 'USR-0002', email: 'sari@demo.id', nama_ibu: 'Sari Kusuma', no_wa: '081398765432', pass: '123456', role: 'IBU', paket: 'TAHUNAN', aktif_sampai: addDays(360), kode_lisensi: 'TDR-SARI-2026', token_sop: 'sop_demo_sari', pin_sop: '4321', dibuat_pada: addDays(-5) + 'T11:00:00Z' },
        { id: 'ADMIN-01', email: 'admin@tenangdirumah.id', nama_ibu: 'Owner TenangDiRumah', no_wa: '081200001111', pass: 'admin123', role: 'ADMIN', paket: 'ADMIN', aktif_sampai: '2099-12-31', kode_lisensi: '', token_sop: '', pin_sop: '' }
      ],
      anak: [
        { id: 'ANK-0001', user_id: 'USR-0001', nama_panggilan: 'Kakak Arka', usia_tahun: 7, kelompok_usia: 'SD_AWAL', total_bintang: 14, streak_hari: 5, tanggal_terakhir_misi: addDays(-1), safe_foods_json: JSON.stringify(['AYAM', 'TELUR', 'KEJU_TAHU']), target_hadiah_teks: 'Tiket Pilih Menu Sarapan Minggu', target_bintang_hadiah: 20, aktif: 'YA' },
        { id: 'ANK-0002', user_id: 'USR-0001', nama_panggilan: 'Adik Nara', usia_tahun: 4, kelompok_usia: 'PAUD_TK', total_bintang: 9, streak_hari: 3, tanggal_terakhir_misi: addDays(-1), safe_foods_json: JSON.stringify(['AYAM', 'TELUR']), target_hadiah_teks: 'Tiket Kemah Selimut Ruang Tamu', target_bintang_hadiah: 15, aktif: 'YA' }
      ],
      logs: [
        { id: 'MIS-0001', user_id: 'USR-0001', anak_id: 'ANK-0001', tanggal: addDays(-4), timer_selesai: 1, rutinitas: { gadget: true, mandi: true, makan: true, tas: true, gigi: true }, belajar_selesai: 1, pillow_talk_selesai: 1, bintang_hari_ini: 8 },
        { id: 'MIS-0002', user_id: 'USR-0001', anak_id: 'ANK-0001', tanggal: addDays(-3), timer_selesai: 1, rutinitas: { gadget: true, mandi: true, makan: true, tas: false, gigi: true }, belajar_selesai: 1, pillow_talk_selesai: 1, bintang_hari_ini: 7 },
        { id: 'MIS-0003', user_id: 'USR-0001', anak_id: 'ANK-0001', tanggal: addDays(-2), timer_selesai: 1, rutinitas: { gadget: true, mandi: true, makan: true, tas: true, gigi: true }, belajar_selesai: 1, pillow_talk_selesai: 1, bintang_hari_ini: 8 },
        { id: 'MIS-0004', user_id: 'USR-0001', anak_id: 'ANK-0001', tanggal: addDays(-1), timer_selesai: 1, rutinitas: { gadget: true, mandi: true, makan: true, tas: true, gigi: false }, belajar_selesai: 1, pillow_talk_selesai: 0, bintang_hari_ini: 6 },
        { id: 'MIS-0005', user_id: 'USR-0001', anak_id: 'ANK-0001', tanggal: t0, timer_selesai: 0, rutinitas: { gadget: true, mandi: true, makan: false, tas: false, gigi: false }, belajar_selesai: 0, pillow_talk_selesai: 0, bintang_hari_ini: 2 }
      ],
      sop: {
        'USR-0001': {
          batas_layar_menit: 45,
          aturan_layar_teks: 'Maksimal 45 menit sore hari. HP wajib berhenti jam 17.30 sebelum Ibu pulang.',
          jadwal_makan_teks: 'Makan siang 12.30, buah potong 15.30, mandi sore 16.30.',
          seragam: { Senin: 'Merah Putih', Selasa: 'Batik Sekolah', Rabu: 'Olahraga', Kamis: 'Pramuka / Kotak', Jumat: 'Muslim / Bebas Rapi' },
          tugasSore: ['HP sudah disimpan sebelum 17.30', 'Sudah mandi sore segar', 'Botol minum & kotak bekal sudah dicuci'],
          kontak_darurat_catatan: 'Hubungi Ibu di WA jika anak demam > 38°C atau rewel.',
          pesan_hari_ini: 'Terima kasih banyak Mbak sudah menemani Arka & Nara hari ini! Bekal besok sudah di chiller ya.'
        }
      },
      belajar: [
        { id: 'BLJ-0001', kelompok_usia: 'PAUD_TK', kategori: 'OBSERVASI', judul: 'Detektif Warna di Kamar', instruksi_singkat: 'Tebak warna benda di layar, lalu tunjuk 1 benda warna yang sama di kamar!', soal: [{ tanya: 'Buah pisang yang matang warnanya apa ya?', opsi: ['Kuning Cerah', 'Biru Laut', 'Ungu Tua'], jawaban: 0 }, { tanya: 'Mana hewan yang suaranya "Meong"?', opsi: ['Bebek', 'Kucing', 'Sapi'], jawaban: 1 }], pillow_talk_tanya: 'Hal apa yang paling bikin kamu senyum hari ini?', kalimat_afirmasi: 'Ibu sayang sekali sama kamu, anak hebat!' },
        { id: 'BLJ-0002', kelompok_usia: 'SD_AWAL', kategori: 'LOGIKA_HITUNG', judul: 'Misi Kapten Belanja Kilat', instruksi_singkat: 'Latih logika & berhitung cepat 5 menit tanpa buku tulis, sambil tiduran santai.', soal: [{ tanya: 'Kakak punya 8 stiker bintang, lalu memberi 3 stiker ke adik. Sisa berapa stiker?', opsi: ['4 Stiker', '5 Stiker', '6 Stiker'], jawaban: 1 }, { tanya: 'Urutan angka: 2, 4, 6, ... Angka berikutnya adalah?', opsi: ['7', '8', '9'], jawaban: 1 }, { tanya: 'Jika temanmu menjatuhkan pensil di kelas, sikap terbaik adalah?', opsi: ['Menertawakan', 'Membantu mengambilkan', 'Pura-pura tidak lihat'], jawaban: 1 }], pillow_talk_tanya: 'Siapa teman yang paling seru diajak main hari ini, dan kalian main apa?', kalimat_afirmasi: 'Ibu bangga sekali lihat kamu makin mandiri menyiapkan tas sekolah sendiri!' },
        { id: 'BLJ-0003', kelompok_usia: 'SD_TENGAH', kategori: 'EMOSI_KARAKTER', judul: 'Tantangan Detektif Waktu & Pola', instruksi_singkat: 'Asah logika mandiri 10 menit tanpa buku dan tanpa bentakan.', soal: [{ tanya: 'Sekarang pukul 19.15. Jika kamu membaca buku 25 menit, pukul berapa selesai?', opsi: ['19.35', '19.40', '19.45'], jawaban: 1 }, { tanya: 'Kalau waktu main game tinggal 2 menit padahal level belum tamat, trik paling keren adalah?', opsi: ['Sembunyikan HP', 'Save game di 2 menit terakhir lalu matikan tepat waktu', 'Marah'], jawaban: 1 }], pillow_talk_tanya: 'Hal baru apa minggu ini yang paling bikin kamu bangga pada diri sendiri?', kalimat_afirmasi: 'Ibu melihat usahamu tiap hari. Istirahat yang nyenyak ya, jagoan!' }
      ],
      bekal: [
        { id: 'BKL-0001', nama_menu: 'Chicken Katsu Air Fryer + Nasi Kepal Nori', estimasi_menit: 12, tag_protein: 'AYAM', cocok_lauk_rumah: 'YA', persiapan_malam_thawing: 'Turunkan 2 potong chicken katsu marinasi dari freezer ke chiller jam 20.00.', bahan: ['2 potong dada ayam marinasi tepung roti', 'Nasi hangat & minyak wijen', '1 lembar nori potong kecil', '4 buah tomat ceri'], langkah_masak_singkat: 'Air fryer ayam 180°C selama 10 menit. Kepal nasi bulat lalu tempel nori.', tips_anti_gtm: 'Potong katsu ukuran sekali gigit agar anak mudah makan sendiri di sekolah.' },
        { id: 'BKL-0002', nama_menu: 'Tamagoyaki Telur Keju Lumer + Roti Panggang', estimasi_menit: 10, tag_protein: 'TELUR', cocok_lauk_rumah: 'YA', persiapan_malam_thawing: 'Tidak perlu thawing! Siapkan keju parut di wadah kecil malam ini.', bahan: ['2 butir telur ayam', '2 sdm keju parut', '2 lembar roti tawar', '1 sdt mentega'], langkah_masak_singkat: 'Kocok telur & keju, dadar gulung 4 menit. Panggang roti oles mentega 2 menit.', tips_anti_gtm: 'Potong telur gulung berbentuk koin agar menarik untuk anak picky eater.' },
        { id: 'BKL-0003', nama_menu: 'Beef Teriyaki Kilat 10 Menit + Brokoli Rebus', estimasi_menit: 14, tag_protein: 'DAGING', cocok_lauk_rumah: 'YA', persiapan_malam_thawing: 'Turunkan daging slice tipis + saus teriyaki ke chiller jam 20.00.', bahan: ['150 gr daging sapi slice tipis', '2 sdm saus teriyaki & bombay', '5 kuntum brokoli', 'Nasi putih hangat'], langkah_masak_singkat: 'Tumis daging slice & bombay 6 menit. Kukus brokoli 3 menit.', tips_anti_gtm: 'Pisahkan brokoli di cup silikon agar tidak menyentuh nasi.' },
        { id: 'BKL-0004', nama_menu: 'Bola Tahu Keju Krispi + Sosis Tumis Mentega', estimasi_menit: 13, tag_protein: 'KEJU_TAHU', cocok_lauk_rumah: 'YA', persiapan_malam_thawing: 'Bentuk bola tahu-keju malam hari lalu simpan di chiller tertutup.', bahan: ['1 kotak tahu putih', '3 sdm keju parut & 1 telur', '2 sosis sapi potong bunga', '1 sdm mentega'], langkah_masak_singkat: 'Air fryer bola tahu keju 8 menit. Tumis sosis mentega 3 menit.', tips_anti_gtm: 'Bentuk sosis menyerupai gurita kecil.' },
        { id: 'BKL-0005', nama_menu: 'Ikan Dori Tepung Krispi + Kentang Wedges', estimasi_menit: 15, tag_protein: 'IKAN', cocok_lauk_rumah: 'YA', persiapan_malam_thawing: 'Turunkan fillet ikan dori dadu dari freezer ke chiller jam 20.00.', bahan: ['150 gr fillet ikan dori', '3 sdm tepung bumbu', '1 genggam kentang wedges frozen', 'Saus tomat organik'], langkah_masak_singkat: 'Balur dori ke tepung lalu air fryer 10 menit bersama kentang wedges.', tips_anti_gtm: 'Dori tanpa duri & tidak amis, aman untuk melatih anak suka ikan.' },
        { id: 'BKL-0006', nama_menu: 'Ayam Ungkep Lengkuas Kilat + Telur Puyuh', estimasi_menit: 11, tag_protein: 'AYAM', cocok_lauk_rumah: 'YA', persiapan_malam_thawing: 'Turunkan stok ayam ungkep homemade ke chiller jam 20.00.', bahan: ['2 potong ayam ungkep', '5 telur puyuh rebus kupas', '1 sdm kecap manis', 'Nasi & irisan timun'], langkah_masak_singkat: 'Air fryer ayam 8 menit. Tumis telur puyuh kecap 2 menit.', tips_anti_gtm: 'Sekalian jadi lauk makan siang orang rumah tanpa masak 2 kali.' }
      ],
      rencanaBekal: {},
      lisensi: [
        { id: 'LIC-0001', kode_aktivasi: 'TDR-DEMO-2026', tipe_paket: 'TAHUNAN', harga_nominal: 79000, sumber_kanal: 'LYNK.ID', email_pembeli: '', nama_pembeli: '', status: 'TERSEDIA', dipakai_user_id: '', dipakai_pada: '', batas_garansi: '', catatan: 'Siap dipakai uji aktivasi', dibuat_pada: addDays(-3) },
        { id: 'LIC-0002', kode_aktivasi: 'TDR-LIFE-2026', tipe_paket: 'LIFETIME', harga_nominal: 129000, sumber_kanal: 'MAYAR', email_pembeli: '', nama_pembeli: '', status: 'TERSEDIA', dipakai_user_id: '', dipakai_pada: '', batas_garansi: '', catatan: 'Stok Lifetime', dibuat_pada: addDays(-2) },
        { id: 'LIC-0003', kode_aktivasi: 'TDR-SARI-2026', tipe_paket: 'TAHUNAN', harga_nominal: 79000, sumber_kanal: 'LYNK.ID', email_pembeli: 'sari@demo.id', nama_pembeli: 'Sari Kusuma', status: 'TERPAKAI', dipakai_user_id: 'USR-0002', dipakai_pada: addDays(-5), batas_garansi: addDays(2), catatan: 'Lunas QRIS', dibuat_pada: addDays(-5) }
      ],
      crmKontak: [
        { KontakID: 'KTK-0001', Nama: 'Rina Wijaya', Email: 'rina@demo.id', NoWA: '081234567890', Segmen: 'Trial', StatusWA: 'Terdaftar', OptOut: 'TIDAK', Catatan: 'Aktif 5 malam' },
        { KontakID: 'KTK-0002', Nama: 'Sari Kusuma', Email: 'sari@demo.id', NoWA: '081398765432', Segmen: 'Premium', StatusWA: 'Terdaftar', OptOut: 'TIDAK', Catatan: 'Paket Tahunan' }
      ],
      blast: [],
      antrian: [],
      notif: { waAktif: false, emailAktif: true, fonnteTersamar: '', adaTokenFonnte: false, matriks: {} },
      rahasia: { FONNTE_TOKEN: '', WEBHOOK_TOKEN: 'wh_demo_99887766' },
      ai: [
        { id: 'AI-0001', penyedia: 'Google Gemini', model: 'gemini-flash-latest', urutan: 1, aktif: true, jenis: 'gemini', endpoint: 'https://generativelanguage.googleapis.com/v1beta', preset: 'gemini', batas: 'Paket gratis AI Studio', punyaKunci: false, kunci: '', hariIni: 0, berhasil: 0, gagal: 0, rataMs: 0, kunciUrl: 'https://aistudio.google.com/apikey' },
        { id: 'AI-0002', penyedia: 'Groq', model: 'llama-3.3-70b-versatile', urutan: 2, aktif: true, jenis: 'openai', endpoint: 'https://api.groq.com/openai/v1', preset: 'groq', batas: 'Sangat cepat', punyaKunci: false, kunci: '', hariIni: 0, berhasil: 0, gagal: 0, rataMs: 0, kunciUrl: 'https://console.groq.com/keys' },
        { id: 'AI-0003', penyedia: 'OpenRouter', model: 'openrouter/free', urutan: 3, aktif: true, jenis: 'openai', endpoint: 'https://openrouter.ai/api/v1', preset: 'openrouter', batas: 'Router gratis', punyaKunci: false, kunci: '', hariIni: 0, berhasil: 0, gagal: 0, rataMs: 0, kunciUrl: 'https://openrouter.ai/settings/keys' },
        { id: 'AI-0004', penyedia: 'Mistral', model: 'mistral-small-latest', urutan: 4, aktif: true, jenis: 'openai', endpoint: 'https://api.mistral.ai/v1', preset: 'mistral', batas: 'Mistral Small', punyaKunci: false, kunci: '', hariIni: 0, berhasil: 0, gagal: 0, rataMs: 0, kunciUrl: 'https://console.mistral.ai/api-keys' }
      ]
    };
  }

  function load() {
    try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch (e) { }
    const d = buatSeed(); save(d); return d;
  }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { } }
  const ok = (data, message) => ({ ok: true, success: true, data, message: message || '', ms: 24, v: '1.0.0-demo' });
  const fail = (message, code) => ({ ok: false, success: false, data: null, message, error: { code: code || 'VALIDATION', message }, ms: 18, v: '1.0.0-demo' });

  function getUser(db, token) {
    if (!token) return null;
    return db.users.find(u => 'demo_' + u.id === token) || null;
  }

  function runOne(db, req) {
    const a = req.action, p = req.payload || {}, u = getUser(db, req.token);
    if (a === 'publik.config') return ok(db.publik);
    if (a === 'auth.login') {
      const em = String(p.email || '').trim().toLowerCase();
      const found = db.users.find(x => x.email === em && x.pass === String(p.password || ''));
      if (!found) return fail('Email atau sandi salah. (Demo Ibu: rina@demo.id / 123456 · Owner: admin@tenangdirumah.id / admin123)', 'AUTH_FAILED');
      return ok({ token: 'demo_' + found.id, me: { id: found.id, email: found.email, nama: found.nama_ibu, role: found.role, paket: found.paket, aktifSampai: found.aktif_sampai } }, 'Selamat datang, ' + found.nama_ibu + '!');
    }
    if (a === 'auth.daftar') {
      const em = String(p.email || '').trim().toLowerCase();
      if (!p.namaIbu || !em) return fail('Nama & email wajib diisi.');
      if (db.users.some(x => x.email === em)) return fail('Email sudah terdaftar.');
      const uid = 'USR-' + String(db.users.length + 1).padStart(4, '0');
      const nu = { id: uid, email: em, nama_ibu: p.namaIbu, no_wa: p.noWa || '', pass: p.password || '123456', role: 'IBU', paket: 'TRIAL', aktif_sampai: addDays(3), kode_lisensi: '', token_sop: 'sop_' + uid.toLowerCase(), pin_sop: '1234', dibuat_pada: new Date().toISOString() };
      db.users.push(nu);
      const usia = Math.min(10, Math.max(3, Number(p.usiaAnak) || 5));
      db.anak.push({ id: 'ANK-' + String(db.anak.length + 1).padStart(4, '0'), user_id: uid, nama_panggilan: p.namaAnak || 'Si Kecil', usia_tahun: usia, kelompok_usia: usia <= 5 ? 'PAUD_TK' : usia <= 8 ? 'SD_AWAL' : 'SD_TENGAH', total_bintang: 0, streak_hari: 0, safe_foods_json: JSON.stringify(['AYAM', 'TELUR', 'KEJU_TAHU']), target_hadiah_teks: 'Tiket Pilih Menu Sarapan Minggu', target_bintang_hadiah: 20, aktif: 'YA' });
      db.sop[uid] = Object.assign({}, db.sop['USR-0001']);
      save(db);
      return ok({ token: 'demo_' + uid, pinAwal: '1234', me: { id: uid, email: em, nama: nu.nama_ibu, role: 'IBU', paket: 'TRIAL' } }, 'Trial 3 malam aktif!');
    }
    if (a === 'sop.bukaPin') {
      const owner = db.users.find(x => x.token_sop === p.token) || db.users[0];
      if (String(p.pin) !== String(owner.pin_sop || '1234')) return fail('PIN salah (PIN Demo: 1234).', 'AUTH_FAILED');
      const anak = db.anak.filter(x => x.user_id === owner.id);
      const t0 = today();
      return ok({ namaKeluarga: 'Rumah Bunda ' + owner.nama_ibu, tanggal: t0, sop: db.sop[owner.id] || db.sop['USR-0001'], anak: anak.map(k => { const l = db.logs.find(x => x.anak_id === k.id && x.tanggal === t0); return { id: k.id, nama: k.nama_panggilan, usia: k.usia_tahun, rutinitas: (l && l.rutinitas) || {} }; }) });
    }
    if (a === 'sop.centangSore') {
      const owner = db.users.find(x => x.token_sop === p.token) || db.users[0];
      if (String(p.pin) !== String(owner.pin_sop || '1234')) return fail('PIN salah.');
      const t0 = today();
      let l = db.logs.find(x => x.anak_id === p.anakId && x.tanggal === t0);
      if (!l) { l = { id: 'MIS-' + Date.now(), user_id: owner.id, anak_id: p.anakId, tanggal: t0, rutinitas: {}, bintang_hari_ini: 1 }; db.logs.push(l); }
      l.rutinitas[p.kunciTugas] = !!p.selesai;
      save(db);
      return ok({ rutinitas: l.rutinitas }, 'Tersinkron ke HP Ibu!');
    }

    if (!u) return fail('Silakan masuk terlebih dahulu.', 'AUTH_REQUIRED');

    if (a === 'auth.boot') {
      const anak = db.anak.filter(x => x.user_id === u.id);
      return ok({ me: { id: u.id, email: u.email, nama: u.nama_ibu, noWa: u.no_wa, role: u.role, paket: u.paket, aktifSampai: u.aktif_sampai, kodeLisensi: u.kode_lisensi, tokenSop: u.token_sop }, statusPaket: { aktif: true, paket: u.paket, sisaHari: u.paket === 'TRIAL' ? 3 : 365, aktifSampai: u.aktif_sampai }, publik: db.publik, anak, aiAktif: db.ai.some(x => x.aktif && x.punyaKunci) });
    }
    if (a === 'ibu.dashboard') {
      const anakList = db.anak.filter(x => x.user_id === u.id);
      const anakAktif = anakList.find(x => x.id === p.anakId) || anakList[0] || null;
      const t0 = today();
      const logHariIni = anakAktif ? db.logs.find(x => x.anak_id === anakAktif.id && x.tanggal === t0) || null : null;
      return ok({ tanggal: t0, anakList, anakAktif, logHariIni, sop: db.sop[u.id] || db.sop['USR-0001'], rencanaBekal: db.rencanaBekal[u.id] || null });
    }
    if (a === 'anak.simpan') {
      const usia = Math.min(10, Math.max(3, Number(p.usiaTahun) || 5));
      const na = { id: 'ANK-' + String(db.anak.length + 1).padStart(4, '0'), user_id: u.id, nama_panggilan: p.namaPanggilan, usia_tahun: usia, kelompok_usia: usia <= 5 ? 'PAUD_TK' : usia <= 8 ? 'SD_AWAL' : 'SD_TENGAH', total_bintang: 0, streak_hari: 0, safe_foods_json: JSON.stringify(['AYAM', 'TELUR', 'KEJU_TAHU']), target_hadiah_teks: p.targetHadiah || 'Tiket Pilih Menu Sarapan Minggu', target_bintang_hadiah: 20, aktif: 'YA' };
      db.anak.push(na); save(db);
      return ok({ id: na.id }, 'Profil ' + na.nama_panggilan + ' ditambahkan!');
    }
    if (a === 'misi.simpan') {
      const t0 = today(), anak = db.anak.find(x => x.id === p.anakId);
      if (!anak) return fail('Profil anak tidak ditemukan.');
      let l = db.logs.find(x => x.anak_id === anak.id && x.tanggal === t0);
      if (!l) { l = { id: 'MIS-' + Date.now(), user_id: u.id, anak_id: anak.id, tanggal: t0, timer_selesai: 0, rutinitas: {}, belajar_selesai: 0, pillow_talk_selesai: 0, bintang_hari_ini: 0 }; db.logs.push(l); }
      if (p.rutinitas) l.rutinitas = p.rutinitas;
      if (p.timerSelesai) l.timer_selesai = 1;
      if (p.belajarSelesai) l.belajar_selesai = 1;
      if (p.pillowTalkSelesai) l.pillow_talk_selesai = 1;
      const bBaru = Object.values(l.rutinitas || {}).filter(Boolean).length + (l.timer_selesai ? 1 : 0) + (l.belajar_selesai ? 2 : 0) + (l.pillow_talk_selesai ? 1 : 0);
      const diff = Math.max(0, bBaru - (l.bintang_hari_ini || 0));
      l.bintang_hari_ini = Math.max(l.bintang_hari_ini || 0, bBaru);
      anak.total_bintang += diff;
      if (anak.tanggal_terakhir_misi !== t0) { anak.streak_hari += 1; anak.tanggal_terakhir_misi = t0; }
      save(db);
      return ok({ totalBintang: anak.total_bintang, streak: anak.streak_hari, bintangHariIni: l.bintang_hari_ini }, 'Progres malam tersimpan!');
    }
    if (a === 'hadiah.tukar') {
      const anak = db.anak.find(x => x.id === p.anakId);
      if (!anak || anak.total_bintang < anak.target_bintang_hadiah) return fail('Bintang belum cukup.');
      anak.total_bintang -= anak.target_bintang_hadiah; save(db);
      return ok({ sisaBintang: anak.total_bintang, hadiah: anak.target_hadiah_teks }, 'Hore! Tiket hadiah berhasil ditukar!');
    }
    if (a === 'belajar.harian') {
      const list = db.belajar.filter(m => m.kelompok_usia === (p.kelompokUsia || 'SD_AWAL'));
      const pool = list.length ? list : db.belajar;
      const idx = (Number(p.indeks) || 0) % pool.length;
      return ok({ misi: pool[idx], totalKatalog: pool.length, indeks: idx, skripPenenang: SKRIP });
    }
    if (a === 'bekal.katalog') return ok(db.bekal);
    if (a === 'bekal.simpan') { db.rencanaBekal[u.id] = p; save(db); return ok(null, 'Jadwal Bekal 15 Menit tersimpan!'); }
    if (a === 'sop.simpan') {
      if (p.pinBaru) u.pin_sop = String(p.pinBaru);
      db.sop[u.id] = { batas_layar_menit: Number(p.batasLayarMenit) || 45, aturan_layar_teks: p.aturanLayar, jadwal_makan_teks: p.jadwalMakan, seragam: p.seragam, tugasSore: p.tugasSore, kontak_darurat_catatan: p.kontakDarurat, pesan_hari_ini: p.pesanHariIni };
      save(db); return ok({ tokenSop: u.token_sop }, 'SOP Pengasuh & Ayah disimpan.');
    }
    if (a === 'sop.rotasiToken') { u.token_sop = 'sop_' + Math.random().toString(36).slice(2, 10); save(db); return ok({ tokenSop: u.token_sop }, 'Link SOP baru dibuat.'); }
    if (a === 'laporan.mingguan') {
      const anak = db.anak.find(x => x.id === p.anakId) || db.anak.find(x => x.user_id === u.id);
      if (!anak) return ok({ anak: null, hari7: [], totalBintang: 0, streak: 0, malamTenang: 0, menitDihemat: 0 });
      const hari7 = []; let malamTenang = 0;
      for (let i = 6; i >= 0; i--) {
        const t = addDays(-i), l = db.logs.find(x => x.anak_id === anak.id && x.tanggal === t);
        const b = l ? (l.bintang_hari_ini || 0) : 0; if (b >= 3) malamTenang++;
        hari7.push({ tanggal: t, label: t.slice(8) + '/' + t.slice(5, 7), bintang: b });
      }
      return ok({ anak, hari7, totalBintang: anak.total_bintang, streak: anak.streak_hari, malamTenang, menitDihemat: malamTenang * 35 });
    }
    if (a === 'lisensi.klaim') {
      const kode = String(p.kode || '').trim().toUpperCase();
      const lic = db.lisensi.find(l => l.kode_aktivasi === kode && l.status === 'TERSEDIA');
      if (!lic) return fail('Kode lisensi tidak tersedia. (Coba kode demo: TDR-DEMO-2026 atau TDR-LIFE-2026)');
      lic.status = 'TERPAKAI'; lic.dipakai_user_id = u.id; lic.email_pembeli = u.email; lic.nama_pembeli = u.nama_ibu; lic.dipakai_pada = today(); lic.batas_garansi = addDays(7);
      u.paket = lic.tipe_paket; u.kode_lisensi = kode; u.aktif_sampai = lic.tipe_paket === 'LIFETIME' ? '2099-12-31' : addDays(365);
      save(db);
      return ok({ paket: u.paket, aktifSampai: u.aktif_sampai, kode }, 'Selamat! Paket ' + u.paket + ' berhasil diaktifkan!');
    }
    if (a === 'garansi.ajukan') {
      const lic = db.lisensi.find(l => l.kode_aktivasi === u.kode_lisensi);
      if (!lic) return fail('Belum ada lisensi berbayar di akun ini.');
      lic.status = 'KLAIM_GARANSI'; lic.catatan = 'Alasan: ' + p.alasan + ' | Refund: ' + p.rekening; save(db);
      return ok(null, 'Klaim Garansi 7 Malam diterima.');
    }
    if (a === 'ai.saranIbu') {
      if (p.jenis === 'bekal') {
        return ok({ penyedia: 'Mode Demo AI', model: 'gemini-flash-latest', hasil: { nama_menu: 'Orak-Arik Telur Keju + Nugget Homemade (' + (p.bahan || 'kulkas') + ')', estimasi_menit: 11, persiapan_malam_thawing: 'Turunkan stok protein dari freezer ke chiller pukul 20.00.', langkah: ['Panaskan sedikit mentega di teflon anti lengket.', 'Masak bahan utama 6 menit hingga matang harum.', 'Tata di kotak bekal terpisah agar anak lahap.'], tips_anti_gtm: 'Tambahkan taburan nori atau potong bentuk bintang.' } }, 'Saran pintar siap!');
      }
      return ok({ penyedia: 'Mode Demo AI', model: 'gemini-flash-latest', hasil: { judul: 'Petualangan ' + (p.minat || 'Luar Angkasa'), instruksi: 'Ajak si kecil menjawab sambil berimajinasi 5 menit!', soal: [{ tanya: 'Jika roket membawa 4 astronot lalu 2 astronot turun ke bulan, berapa yang masih di roket?', opsi: ['1 Astronot', '2 Astronot', '3 Astronot'], jawaban: 1 }], pillow_talk: 'Kalau kamu jadi kapten roket besok, planet apa yang ingin kamu kunjungi bersama Ibu?', afirmasi: 'Kamu luar biasa kreatif malam ini!' } }, 'Misi personal dibuat!');
    }

    // ADMIN
    if (u.role !== 'ADMIN') return fail('Khusus Owner / Admin.', 'FORBIDDEN');
    if (a === 'admin.dashboard') {
      const ibu = db.users.filter(x => x.role !== 'ADMIN');
      const terpakai = db.lisensi.filter(l => l.status === 'TERPAKAI');
      return ok({
        kpi: { totalIbu: ibu.length, trialAktif: ibu.filter(x => x.paket === 'TRIAL').length, memberPremium: ibu.filter(x => x.paket !== 'TRIAL').length, konversiPersen: ibu.length ? Math.round((ibu.filter(x => x.paket !== 'TRIAL').length / ibu.length) * 100) : 0, omzetRp: terpakai.reduce((s, l) => s + Number(l.harga_nominal || 0), 0), stokLisensiTersedia: db.lisensi.filter(l => l.status === 'TERSEDIA').length, antreanGaransi: db.lisensi.filter(l => l.status === 'KLAIM_GARANSI').length },
        paketSplit: { tahunan: terpakai.filter(l => l.tipe_paket === 'TAHUNAN').length, lifetime: terpakai.filter(l => l.tipe_paket === 'LIFETIME').length },
        tren14Hari: Array.from({ length: 14 }, (_, i) => ({ label: addDays(i - 13).slice(8) + '/' + addDays(i - 13).slice(5, 7), daftar: (i % 3) + 1, aktivasi: i % 4 === 0 ? 1 : 0 })),
        klaimGaransi: db.lisensi.filter(l => l.status === 'KLAIM_GARANSI'),
        pengaturan: db.publik,
        rahasiaStatus: { FONNTE_TOKEN: { ada: !!db.rahasia.FONNTE_TOKEN, samar: db.rahasia.FONNTE_TOKEN ? 'FNT••••••xyz' : '' }, WEBHOOK_TOKEN: { ada: true, samar: 'wh_d••••••766' } }
      });
    }
    if (a === 'admin.lisensi') {
      let l = db.lisensi.slice().reverse();
      if (p.status && p.status !== 'SEMUA') l = l.filter(x => x.status === p.status);
      if (p.cari) { const q = p.cari.toLowerCase(); l = l.filter(x => (x.kode_aktivasi + ' ' + x.email_pembeli + ' ' + x.sumber_kanal).toLowerCase().includes(q)); }
      return ok(l);
    }
    if (a === 'admin.genLisensi') {
      const qty = Math.min(200, Math.max(1, Number(p.jumlah) || 10));
      const kodeList = [];
      for (let i = 0; i < qty; i++) {
        const k = 'TDR-' + Math.random().toString(36).slice(2, 6).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
        kodeList.push(k);
        db.lisensi.push({ id: 'LIC-' + String(db.lisensi.length + 1).padStart(4, '0'), kode_aktivasi: k, tipe_paket: p.paket || 'TAHUNAN', harga_nominal: p.paket === 'LIFETIME' ? 129000 : 79000, sumber_kanal: p.sumber || 'LYNK.ID', email_pembeli: '', nama_pembeli: '', status: 'TERSEDIA', dipakai_user_id: '', dipakai_pada: '', batas_garansi: '', catatan: 'Batch Demo', dibuat_pada: today() });
      }
      save(db); return ok({ jumlah: qty, kodeList }, qty + ' kode lisensi dibuat!');
    }
    if (a === 'admin.ubahLisensi') {
      const l = db.lisensi.find(x => x.id === p.id);
      if (l) { l.status = p.status; save(db); }
      return ok(null, 'Status lisensi diperbarui.');
    }
    if (a === 'admin.pengaturan') { Object.assign(db.publik, p); save(db); return ok(null, 'Pengaturan disimpan.'); }
    if (a === 'admin.rahasia') { db.rahasia[p.kunci] = p.nilai === '__HAPUS__' ? '' : p.nilai; save(db); return ok({ kunci: p.kunci, ada: !!db.rahasia[p.kunci] }, p.kunci + ' disimpan aman.'); }
    if (a === 'crm.list') return ok({ kontak: db.crmKontak, blast: db.blast, antrian: db.antrian, notif: db.notif });
    if (a === 'crm.sync') return ok({ ditambah: 0, diperbarui: db.crmKontak.length }, 'Sinkronisasi CRM selesai.');
    if (a === 'crm.optout') { const k = db.crmKontak.find(x => x.KontakID === p.id); if (k) k.OptOut = p.optOut ? 'YA' : 'TIDAK'; save(db); return ok(null, 'Opt-Out diperbarui.'); }
    if (a === 'crm.blast') {
      const target = db.crmKontak.filter(x => x.OptOut !== 'YA' && (p.sasaran === 'SEMUA' || x.Segmen === p.sasaran));
      db.blast.unshift({ BlastID: 'BLW-' + (db.blast.length + 1), Judul: p.judul, Sasaran: p.sasaran, Total: target.length, Status: 'Antri', Tanggal: today() });
      save(db); return ok({ total: target.length }, 'Blast masuk antrean (' + target.length + ' kontak).');
    }
    if (a === 'notif.simpan') { db.notif.waAktif = !!p.waAktif; db.notif.emailAktif = !!p.emailAktif; save(db); return ok(null, 'Saklar notifikasi disimpan.'); }
    if (a === 'migrasi.jalankan') {
      return ok({ mode: p.dryRun !== false ? 'DRY_RUN' : 'SYNC_SELESAI', namaSumber: 'Spreadsheet Lama (Simulasi)', laporan: [{ tab: 'USERS', totalSumber: 42, inserted: 12, updated: 4, skipped: 26 }, { tab: 'LISENSI', totalSumber: 100, inserted: 20, updated: 0, skipped: 80 }, { tab: 'ANAK', totalSumber: 58, inserted: 15, updated: 3, skipped: 40 }] }, p.dryRun !== false ? 'Dry-Run selesai (belum ada data ditulis).' : 'Delta-Sync migrasi selesai!');
    }
    if (a === 'ai.list') return ok(db.ai);
    if (a === 'ai.katalog') return ok({ kebutuhan: 'teks', urutan: ['gemini', 'groq', 'openrouter', 'mistral'], preset: { gemini: { penyedia: 'Google Gemini', jenis: 'gemini', endpoint: 'https://generativelanguage.googleapis.com/v1beta', model: [{ id: 'gemini-flash-latest', ket: 'Flash terbaru', gambar: true }, { id: 'gemini-2.5-flash', ket: 'Gemini 2.5 Flash', gambar: true }] }, groq: { penyedia: 'Groq', jenis: 'openai', endpoint: 'https://api.groq.com/openai/v1', model: [{ id: 'llama-3.3-70b-versatile', ket: 'Llama 3.3 70B', gambar: false }] }, openrouter: { penyedia: 'OpenRouter', jenis: 'openai', endpoint: 'https://openrouter.ai/api/v1', model: [{ id: 'openrouter/free', ket: 'Router gratis', gambar: true, gratis: true }] }, mistral: { penyedia: 'Mistral', jenis: 'openai', endpoint: 'https://api.mistral.ai/v1', model: [{ id: 'mistral-small-latest', ket: 'Mistral Small', gambar: true }] } } });
    if (a === 'ai.model') { const x = db.ai.find(m => m.id === p.id); return ok({ id: p.id, penyedia: x.penyedia, model: x.model, kebutuhan: 'teks', rekomendasi: [], langsung: [{ id: x.model, nama: x.penyedia + ' Default', gambar: true }], diambil: new Date().toISOString(), galat: '' }); }
    if (a === 'ai.kunci') { const x = db.ai.find(m => m.id === p.id); x.punyaKunci = p.nilai !== '__HAPUS__'; x.kunci = x.punyaKunci ? 'AIza••••••890' : ''; save(db); return ok({ id: x.id, ada: x.punyaKunci, samar: x.kunci }, 'Kunci AI tersimpan (Demo).'); }
    if (a === 'ai.simpan') {
      if (p.urutanIds) { db.ai.sort((x, y) => p.urutanIds.indexOf(x.id) - p.urutanIds.indexOf(y.id)); }
      else { const x = db.ai.find(m => m.id === p.id); if (x) { if (p.model) x.model = p.model; if (p.aktif !== undefined) x.aktif = !!p.aktif; } }
      save(db); return ok(null, 'Konfigurasi AI disimpan.');
    }
    if (a === 'ai.uji') return ok({ ms: 340, jawaban: { ok: true } }, 'Koneksi AI berhasil diuji (Mode Demo, 340 ms).');
    return fail('Aksi demo tidak ditemukan: ' + a);
  }

  global.DemoEngine = {
    async handle(req) {
      const db = load();
      await new Promise(r => setTimeout(r, 35)); // Instan tapi tetap terasa nyata
      if (req.action === 'batch') {
        const calls = (req.payload && req.payload.calls) || [];
        return ok(calls.map(c => runOne(db, { action: c.action, token: req.token, payload: c.payload || {} })));
      }
      const sesudah = req.payload && req.payload._sesudah;
      const res = runOne(db, req);
      if (res.ok && sesudah) {
        const tok = (res.data && res.data.token) || req.token;
        res.sesudah = sesudah.map(c => runOne(db, { action: c[0], token: tok, payload: c[1] || {} }));
      }
      return res;
    }
  };
})(window);
