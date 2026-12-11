---
name: garis-cerita-video
description: Membuat video edukasi sejarah/fakta 9:16 gaya stickman berbahasa Indonesia (suara Ardi) untuk YouTube Shorts dan Facebook Reels dari satu topik, lengkap dengan naskah, riset fakta, hook 5 detik, teks hook 3 detik per bagian, watermark logo GarisCerita, kartu penutup subscribe, serta judul dan caption. Gunakan saat pengguna meminta "buatkan naskah sejarah ...", "buatkan vidionya", "caption untuk youtube short", "tambah ajakan subscribe", atau menyebut GarisCerita.
---

# /garis-cerita-video

Alur lengkap yang dipakai di repo GarisCerita. Baca juga `docs/PANDUAN-PRODUKSI-CLOUD.md` (indeks video dan pelajaran) dan `docs/caption/FORMAT-CAPTION.md` (format caption).

## Preferensi tetap pengguna
- Bahasa Indonesia, suara `id-ID-ArdiNeural` (-10%). Format 9:16, durasi 1–2 menit (cerita khusus boleh lebih panjang).
- Ambil versi sejarah yang paling banyak dipakai. Bagian yang diperdebatkan: "diduga" atau "masih diperdebatkan". Jangan mengarang nama, tahun, atau angka. Cari fakta dengan WebSearch, lalu catat apa yang belum terverifikasi di "Catatan fakta".
- 5 detik pertama harus memancing penasaran. Tiap bagian diawali teks hook 3 detik (dua baris besar). Watermark logo GarisCerita kiri atas. **Setiap video diakhiri ajakan subscribe.**
- Alur komunikasi: pengguna minta naskah, jawab dengan naskah lengkap (hook, bagian bertimestamp, usulan teks hook, caption, catatan fakta) dan simpan ke `docs/naskah/<topik>.md`. Setelah pengguna bilang "Buatkan", jadikan video. Jika pengguna hanya mengirim potongan naskah, lengkapi sendiri dan beri tahu mana yang buatan sendiri.
- Setiap hasil: commit dan push ke branch kerja (jangan buat PR kecuali diminta), kirim video dengan SendUserFile, lalu tawarkan judul dan caption.

## Langkah membuat video (satu video)
1. **Naskah**: `docs/naskah/<topik>.md`, 230–260 kata untuk 1,5–2 menit. Tulis angka tahun dalam kata bila TTS bisa salah baca (mis. "sembilan ribu tahun"). Hindari tanda hubung pada kata yang dibaca (mis. "bak so").
2. **Folder video**: salin `kopi-ep04/web` ke `<topik>/web`, hapus `words.js warp.js scenes.js`, salin `kopi-ep04/captions.json`, tulis `script.json` (daftar kalimat).
3. **Suara dan waktu kata**: `sed "s#kopi-ep04#<topik>#" scripts/kopi/tts.sh > scripts/kopi/tts_<topik>.sh`, jalankan di background (perlu internet ke speech.platform.bing.com). Hasil: `audio/words_new.json` dan daftar waktu tiap kalimat.
4. **Props dan builder**: tulis `scripts/<topik>/env_<topik>.js` (props gambar kanvas, objek `XXX_ITEMS`, background baru), `<topik>_build.py` (contoh: `scripts/tisu/tisu_build.py`, `scripts/padi/padi_build.py`), dan `spec.py` (daftar `SCENES` memakai waktu kata: helper `TG` untuk tag, `HK` untuk hook, `sc` untuk adegan).
5. **Cek gambar**: `node skills/stick-figure/engine/tools/render.js stills t1,t2,...` dan buat lembar kontak dengan PIL. Perbaiki tumpang tindih sebelum render.
6. **Render** (background): `cd <topik> && bash ../skills/stick-figure/engine/make.sh . keep`, lalu tunggu penanda `finished` pada log dengan Monitor (jangan `sleep`).
7. **Finalisasi**: cek durasi dan beberapa frame, salin `*-upload.mp4` dari `/root/reels/Upload/` ke folder video, hapus `seg silent.mp4 stills` dengan `rm -rf "${d:?}/seg"` (variabel wajib ber-guard), commit, push, kirim video.
8. **Ajakan subscribe**: akhir narasi sudah memuat ajakan subscribe (tambahkan kartu `subbtn` dari `env_tisu.js`), atau tambahkan kartu penutup standar ke video jadi lewat `scripts/outro/add_outro.sh <video.mp4>` (tanpa render ulang, 4,6 detik: logo besar, tombol SUBSCRIBE dan lonceng, suara "Subscribe GarisCerita dan nyalakan lonceng!"). Jangan menambahkannya dua kali (tisu dan air sudah memuatnya).

## Lingkungan
```bash
export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome NODE_PATH=/home/user/GarisCerita/kit/node_modules
```
MP4 tidak masuk git (`.gitignore`); video jadi ada di `/root/reels/Upload/` (hilang bila container direset), cadangan sebelum outro di `/root/reels/sebelum_outro/`.

## Pelajaran penting
- Item dan karakter pada adegan peta (`bg:map`) ikut skala kamera peta; teks dan `kin` tidak.
- Hook `kin` hanya tampil selama adegan induknya (adegan pembuka ≥ 3 detik).
- Gunakan `calendarFit` (kartu kalender yang muat teks tahun panjang) dan jangan memakai `sawah`, `village`, `garden` (latar menampilkan pilar aneh); pakai `farm`, `highland`, `rays`, `plain`.
- Berkas sementara render (`audio/`, `seg/`) jangan di-commit sebelum dibersihkan; log render di `.gitignore`.
- Pengaman melarang `rm -rf $var/...`; tulis `"${d:?}/..."`.

## Format lain
- Video resep ASMR tanpa narasi bergaya lukisan: lihat skill `resep-asmr-ghibli`.
