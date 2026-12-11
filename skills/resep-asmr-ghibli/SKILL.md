---
name: resep-asmr-ghibli
description: Referensi format video resep "ASMR tanpa narasi" bergaya animasi lukisan hangat (mirip Ghibli), 9:16 sekitar 30-35 detik, pelajaran dari satu video contoh (cumi bakar sambal). Pakai saat pengguna minta video resep atau masakan tradisional Nusantara, video tanpa suara narator, atau "gaya seperti video referensi resep".
---

# Format video resep ASMR gaya lukisan (referensi)

Dipelajari dari satu video contoh milik kreator lain (cumi bakar sambal, 34 detik).
Yang dipelajari hanya FORMAT dan pola penyutradaraannya. Jangan menyalin gambar,
nama akun, atau watermark kreator itu. Pakai watermark GarisCerita sendiri.

## Spesifikasi video contoh
- 1080x1920, 30 fps, 34,2 detik, audio AAC stereo.
- 11 shot, tiap shot sekitar 3 detik. Tidak ada teks di layar, kecuali watermark kecil di kiri atas.
- Tidak ada narator. Audio berupa lapisan suara datar (musik lembut dan suara bahan), levelnya stabil sekitar -17 dB, dengan fade-in di awal.
- Akhir: layar meredup, logo akun di tengah (kartu penutup).
- Gambar bergaya lukisan hangat ala anime: warna jenuh lembut, cahaya matahari menembus daun atau air, garis halus. Hasil generator video AI, bukan animasi kode.

## Pola cerita (resep dari bahan sampai hidangan)
1. Mendapatkan bahan utama (tangan mengambil cumi dengan bubu bambu di air jernih).
2. Memetik bahan bumbu (cabai merah di pohon).
3. Menyiapkan bumbu (mengupas bawang ke cobek batu).
4. Menumbuk sambal (close-up ulekan di cobek).
5. Menyiapkan bahan utama (pisau membelah cumi di talenan kayu).
6. Menyiapkan api (kayu bakar dan jaring panggang, bara menyala).
7. Mulai memasak (sendok mengoles sambal ke cumi di atas daun pisang).
8. Sambal merata, bara menyala di bawah.
9. Hasil matang (gosong keemasan, uap mengepul).
10. Dipotong (pisau memotong, bagian dalam terlihat).
11. Kartu penutup.

Aturan penyutradaraan yang berulang:
- Selalu close-up tangan dan benda, wajah tidak pernah ditampilkan.
- Satu aksi per shot, mudah dipahami tanpa teks.
- Urutan "alam, bahan, bumbu, api, matang, potong" dengan ritme tetap 3 detik.
- Warna makin hangat (oranye dan merah) mendekati hasil akhir.

## Cara menerapkannya di GarisCerita
Mesin kita menggambar adegan dengan kode (gaya stickman), jadi TIDAK bisa meniru gaya lukisan hasil generator video AI. Dua jalur:
1. **Versi stickman dengan kode (otomatis).** Pertahankan strukturnya: 10-11 adegan x 3 detik, close-up benda (cobek, cabai, bara, daun pisang), tanpa narator, musik lembut dan efek suara per aksi (tumbuk, desis, api). Pakai teks hook 3 detik di awal dan kartu subscribe di akhir seperti biasa. Perlu props baru di `scripts/<seri>/env_<seri>.js` (cobek, ulekan, jaring panggang, daun pisang).
2. **Versi lukisan (butuh generator video AI di luar sini).** Pengguna membuat 10-11 klip 3 detik dari daftar shot di atas, lalu Claude merangkainya dengan ffmpeg: potong sama panjang, sambung, tambah musik, watermark GarisCerita kiri atas, kartu subscribe `/root/reels/outro-subscribe.mp4` di akhir.

Naskah resep untuk format ini ditulis sebagai daftar shot (nomor, detik, aksi, suara), bukan narasi.

## Yang perlu ditanyakan atau dicek
- Resep Nusantara yang akan dibuat dan bahan utamanya.
- Pakai narator atau murni ASMR (contoh referensi murni ASMR).
- Fakta asal-usul hidangan tetap diriset seperti video sejarah, bila ingin ditambah teks singkat.

## Catatan hak cipta
Video referensi milik akun lain. Jangan unggah ulang, jangan pakai potongannya, jangan tiru logonya.
