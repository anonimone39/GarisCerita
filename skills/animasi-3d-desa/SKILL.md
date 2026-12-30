---
name: animasi-3d-desa
description: Membuat video cerita 3D tokoh stickman desa (9:16, 2,5-3 menit) untuk GarisCerita dengan three.js - tokoh berekspresi, kamera sinematik yang selalu bergerak, sisipan penjelasan potongan tanah, hujan dan perubahan waktu. Pakai saat pengguna minta "video 3D", "seperti contoh karakter/gerakan/sorotan", atau cerita petani/desa versi 3D.
---

# Animasi 3D desa

Dipelajari dari contoh milik akun lain yang dikirim pemilik channel. Hanya pola yang dicatat; jangan menyalin tokoh, watermark, nama akun, atau ceritanya.

## Pola dari contoh
- Durasi sekitar 2 menit 55 detik, tegak 9:16.
- Sekitar 23 shot; median 6 detik, rentang 1,5 sampai 26 detik. Di dalam shot panjang kamera tetap bergerak.
- Sorotan: mendekat (push-in), menjauh (pull-out), memutar pelan, sudut rendah, dari udara, close-up wajah, rombongan sejajar, potongan bawah tanah yang memperlihatkan akar.
- Tokoh: kepala bulat putih bergaris, mata oval besar, alis tegas, kumis; tangan dan kaki hitam tipis; baju khas (sarung, caping, topi koboi). Emosi jelas: marah (wajah memerah, keringat), sedih, sinis (mata setengah), kaget.
- Gerak selalu punya tujuan: memegang payung atau kertas, melempar, berjalan, menunjuk.
- Suasana: hujan, genangan, langit mendung, lalu cerah.

## Penerapan di repo
- Kode: `scripts/klip3d/` (`scene.js` set dan tokoh, `cerita.anim.js` cerita dan kamera, `suara3d.py` suara/musik/efek, `render_cerita.sh`).
- Tokoh tetap milik GarisCerita: lihat `docs/karakter/`.
- Susun cerita: pembuka memancing, pengenalan, cara baru, diejek, ujian (hujan), penjelasan sebab (potongan tanah), hasil, damai, pertanyaan penonton.
- Shot: ganti tiap 4-7 detik, wajah selalu diambil dari depan tokoh.
- Ajakan subscribe: ikuti permintaan terakhir pemilik channel (untuk video pepaya 3D diminta tanpa subscribe).
- Fakta pertanian yang umum saja; jelaskan bahwa cerita fiksi.
