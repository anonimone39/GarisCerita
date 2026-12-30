# Panduan produksi video GarisCerita di sesi cloud (baca ini dulu supaya hemat token)

Sesi baru: "Baca docs/PANDUAN-PRODUKSI-CLOUD.md, README.md, PEMASANGAN.md lalu lanjutkan." Jangan baca ulang semua naskah; cukup folder yang relevan.

## Preferensi pengguna (tetap berlaku)
- Bahasa Indonesia. Suara Ardi (`id-ID-ArdiNeural`, -10%). Format 9:16.
- Fakta: ambil versi paling banyak dipakai buku sejarah; bagian yang diperdebatkan ditulis "diduga/masih diperdebatkan"; jangan mengarang nama/tahun. Cek dengan pencarian web, catat yang belum terverifikasi.
- Tiap video: watermark logo GarisCerita kiri atas (`kopi-ep04/web/logo.png`), teks hook 3 detik di awal tiap bagian, 5 detik pertama harus menarik.
- Alur biasa: pengguna minta naskah → saya tulis naskah (docs/naskah) → pengguna bilang "Buatkan" → saya jadikan video. Jika pengguna hanya mengirim potongan naskah, lengkapi sendiri dan beri tahu.
- Setiap hasil: commit + push ke branch `claude/gifted-shannon-x1cal6` (jangan buat PR kecuali diminta), kirim video dengan SendUserFile.
- Caption/judul/deskripsi: format di docs/caption/FORMAT-CAPTION.md.

## Lingkungan cloud
```bash
export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome NODE_PATH=/home/user/GarisCerita/kit/node_modules
```
- Suara butuh jaringan ke speech.platform.bing.com (environment "GarisCerita"); `tts_edge.py` sudah dipatch memakai proxy.
- Video jadi: `/root/reels/Upload/<nama>-upload.mp4`. **MP4 tidak masuk git (.gitignore); hilang jika container direset.** Backup video lewat Releases/Drive jika perlu.
- Bersihkan folder dengan variabel ber-guard: `rm -rf "${d:?}/seg" ...` (rm dengan variabel kosong diblokir).
- Perintah panjang: jalankan di background (`run_in_background`) dan tunggu dengan Monitor `until grep -q finished log`. Jangan `sleep`.

## Pipa kerja (satu video)
1. `<folder>/script.json` = daftar kalimat narasi.
2. TTS + ukur waktu kata: `bash scripts/kopi/tts.sh`-turunan (`sed 's#kopi-ep04#<folder>#'`), keluarannya `audio/words_new.json` (waktu per kalimat; baris 'line' mulai 0).
3. Spec adegan `scripts/<seri>/spec.py` (daftar `SCENES` memakai waktu kata; helper TG=tag, HK=teks hook, sc=adegan).
4. Builder `scripts/<seri>/*_build.py` menyalin web/, env props, engine, lalu `build.py scenes` menulis scenes.js, audio.py.
5. Cek gambar: `node skills/stick-figure/engine/tools/render.js stills t1,t2,...` lalu lembar kontak PIL.
6. Render: `cd <folder> && bash ../skills/stick-figure/engine/make.sh . keep` (background, ±4–25 menit tergantung durasi).
7. Salin `*-upload.mp4` ke folder video, hapus seg/silent/stills, commit, push, kirim.

## Indeks video (folder → builder → catatan)
| Video | Folder | Builder/spec | Durasi |
|---|---|---|---|
| Sejarah Cabai Part 1–7 | `sejarah-cabai-part1..7` | skill stick-figure (shots.js tulis tangan) | 40–60 s |
| Demak Part 1–3 + gabungan | `demak-part1..3`, `demak-lengkap` | scripts/gabung-demak.sh | 3 menit total |
| Jejak Sawit Part 1–10 (+watermark via ffmpeg overlay) | `jejak-sawit-part1..10` | scripts/jejak-sawit/build.py + spec2–10 | 55–68 s |
| Kopi Ep04 | `kopi-ep04` | scripts/kopi/kopi_build.py + spec.py | 73 s |
| Sejarah Kopi Indonesia | `kopi-indonesia` | KD=kopi-indonesia SPEC=spec_id.py kopi_build.py | 91 s |
| Sejarah Ayam Part 1–6 | `sejarah-ayam-part1..6` | scripts/ayam/ayam_build.py N + render_all.sh | 70–84 s |
| Kapal Kayu | `kapal-kayu` | scripts/kapal/kapal_build.py | 109 s |
| Bakso | `bakso` | scripts/bakso/bakso_build.py | 98 s |
| Mie (sejarah) | `mie` | scripts/mie/mie_build.py | 105 s |
| Krakatau dan Anak Krakatau | `krakatau` | scripts/krakatau/krk_build.py | 98 s |
| Kereta api pertama di Indonesia | `kereta-pertama` | scripts/kereta/kereta_build.py | 90 s |
| Sejarah padi di Indonesia | `padi` | scripts/padi/padi_build.py | 98 s |
| Sejarah tisu | `tisu` | scripts/tisu/tisu_build.py | 80 s |
| Sejarah air mineral | `air` | scripts/air/air_build.py | 93 s |
| Maqmaquen (balapan) | `maqmaquen` | scripts/maq/maq_build.py | 6 menit 43 s |
| Horor: Kamar Tujuh | `horor-kamar7` | scripts/horor/horor_build.py | 107 s |
| Horor: Video Call, Lantai 13 | `horor-videocall`, `horor-lantai13` | scripts/horor/horor2_build.py <folder> spec_vc.py / spec_l13.py | 73 s / 82 s |
| Horor komedi: Pocong Magang | `horor-pocong` | scripts/pocong/pocong_build.py | 108 s |
Naskah tanpa video: `docs/naskah/mie_ayam.md`, `horor_komedi_kuntilanak_seblak.md` (draf Adegan 1–5 buatan Claude; penutup dari pengguna). Naskah mie ayam dan bakso sudah ada; bakso sudah jadi video.
Perpustakaan props: env_kopi.js (kopi), env_ayam.js (ayam, forest/farm bg), env_race.js (mobil, trek, flash), env_kapal.js (papan kapal, kalender muat), env_bakso.js (mangkuk, gerobak), env_horor.js/env_horor2.js (kos, lorong, kantor, lift, hantu, ponsel), env_pocong.js, env_mie.js.

## Kartu penutup subscribe (semua video)
- Setiap video harus berakhir dengan ajakan subscribe. Video baru: masukkan ajakan di narasi dan kartu `subbtn` (lihat tisu, air), atau tempelkan kartu standar: `bash scripts/outro/add_outro.sh /root/reels/Upload/<nama>-upload.mp4` (menambah 4,6 detik tanpa render ulang; cadangan asli di `/root/reels/sebelum_outro/`).
- Kartu standar dibuat dari `scripts/outro/outro_build.py` lalu dipotong 4,6 detik menjadi `/root/reels/outro-subscribe.mp4`.
- Skill ringkasan alur: `skills/garis-cerita-video/SKILL.md`.

## Memasang skill
- Di repo: `skills/garis-cerita-video/` dan tautan proyek `.claude/skills/garis-cerita-video` (otomatis terbaca saat sesi dibuka di repo ini).
- Di mesin sendiri: `ln -s <repo>/skills/garis-cerita-video ~/.claude/skills/garis-cerita-video`, lalu jalankan `/garis-cerita-video` atau minta "buatkan naskah/video sejarah ...".

## Pelajaran (hindari kesalahan berulang)
- Di adegan peta (`bg:map`), item dan karakter ikut skala/kamera peta; tulisan dan kin tidak. Gunakan tag/kin untuk teks.
- `calendarCard` asli meluap untuk teks panjang; gunakan versi `calendarFit` (env_kapal.js).
- Hook `kin` hanya tampil selama adegan induknya: adegan pembuka teks hook harus ≥3 detik.
- Env var `KD`/`SPEC` untuk kopi_build.py harus di-export di perintah yang sama; kalau tidak, ia membangun ulang kopi-ep04.
- `make.sh` menghitung adegan dari `grep -c "SHOTS.push"`; build.py menambah komentar penanda.
- Kata dengan tanda hubung dibaca TTS; tulis "bak so" bila perlu.
- Watermark pada video lama tanpa render ulang: ffmpeg overlay logo 172 px di (30,34), CRF 21.

| sambal | scripts/sambal/sambal_build.py | 38 s, resep sambal terasi (format resep) |

| nasi-uduk | scripts/nasiuduk/uduk_build.py | sekitar 95 s, fiksi pedagang nasi uduk malam |

| hp-sejarah | scripts/hp/hp_build.py | sekitar 85 s, sejarah handphone |

| batik | scripts/batik/batik_build.py | sekitar 75 s, sejarah batik |

| kota-jakarta, kota-surabaya, kota-bandung, kota-semarang, kota-banyuwangi | scripts/kota (CITY=nama, render_all.sh) | sekitar 45-55 s, asal nama kota |
| kota-medan, kota-makassar, kota-yogyakarta, kota-bogor, kota-palembang | scripts/kota (setup2.py, KOTA="..." redo.sh) | sekitar 51-55 s, asal nama kota |

| bajak-laut | scripts/bajak/bajak_build.py | sekitar 101 s, cerita fiksi (tokoh bergerak: env_bajak.js) |

| bajak-laut-2 | scripts/bajak/bajak2_build.py (spec2.py) | sekitar 94 s, cerita fiksi lanjutan |

| petani-pepaya | scripts/petani/petani_build.py | sekitar 97 s, fiksi; karakter Raka & Pak Hendra (docs/karakter, env_petani.js) |

## Container baru: pasang ulang alat (minta izin pengguna dulu)
- `cd kit && PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install && python3 -m venv .venv && .venv/bin/pip install numpy scipy soundfile edge-tts pillow sherpa-onnx` (model suara besar tidak diperlukan).
- `mkdir -p /root/reels/Upload` sebelum render, supaya make.sh membuat versi upload.

## Video 3D (three.js)
- Set dan tokoh Raka & Pak Hendra: `scripts/klip3d/scene.js`. Cerita pepaya: `cerita.anim.js` + `build_cerita.py`, halaman `cerita.html`.
- Render: `bash scripts/klip3d/render_cerita.sh` (4 bagian paralel). Audio dan waktu kata dipakai ulang dari video 2D `petani-pepaya`, jadi render versi 2D dulu bila belum ada `/root/reels/Upload/petani-pepaya-upload.mp4`.
