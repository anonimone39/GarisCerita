import json, os, shutil
ROOT = '/home/user/GarisCerita'
S = {
 'jakarta': ["Tahukah kamu? Sebelum bernama Jakarta, kota ini sudah berkali-kali ganti nama!",
  "Dulu kawasan ini dikenal sebagai Sunda Kelapa, pelabuhan ramai milik Kerajaan Sunda.",
  "Pada dua puluh dua Juni seribu lima ratus dua puluh tujuh, pasukan pimpinan Fatahillah merebut Sunda Kelapa dari Portugis.",
  "Namanya pun diganti menjadi Jayakarta, yang sering diartikan sebagai kemenangan.",
  "Tahun seribu enam ratus sembilan belas, Belanda menguasai kota ini, dan namanya diubah menjadi Batavia.",
  "Saat pendudukan Jepang tahun seribu sembilan ratus empat puluh dua, nama Batavia diganti menjadi Jakarta, singkatan dari Jayakarta.",
  "Hingga kini, dua puluh dua Juni diperingati sebagai hari ulang tahun Jakarta.",
  "Kamu tinggal di kota apa? Tulis di komentar, dan subscribe GarisCerita!"],
 'surabaya': ["Benarkah nama Surabaya berasal dari pertarungan ikan hiu dan buaya?",
  "Legenda paling populer bercerita tentang Sura, si ikan hiu, dan Baya, si buaya.",
  "Keduanya sering berkelahi memperebutkan mangsa di lautan.",
  "Dalam satu pertarungan sengit, ekor Sura hampir putus digigit Baya, lalu Sura kembali ke laut.",
  "Dari nama Sura dan Baya itulah, konon, lahir nama Surabaya. Kisah ini juga menjadi lambang kota.",
  "Tapi ada tafsir lain. Sura berarti jaya atau selamat, dan baya berarti bahaya. Artinya, selamat menghadapi bahaya.",
  "Jadi, hiu dan buaya adalah legenda, sedangkan asal nama sebenarnya masih diperdebatkan.",
  "Menurutmu, versi mana yang paling seru? Tulis di komentar, dan subscribe GarisCerita!"],
 'bandung': ["Tahukah kamu? Tanah tempat Bandung berdiri dulunya adalah dasar sebuah danau!",
  "Nama Bandung paling sering dikaitkan dengan kata bendung, atau bendungan.",
  "Menurut versi yang populer, letusan Gunung Tangkuban Perahu membendung Sungai Citarum, hingga terbentuk danau raksasa.",
  "Lama-kelamaan, air danau itu surut, dan bekas dasarnya menjadi dataran Bandung.",
  "Ada juga versi lain. Nama Bandung berasal dari perahu bandung, dua perahu yang diikat menjadi satu.",
  "Pada dua puluh lima September seribu delapan ratus sepuluh, Bandung resmi menjadi ibu kota Kabupaten Bandung.",
  "Tanggal itu kini diperingati sebagai hari jadi Kota Bandung.",
  "Kamu pernah ke Bandung? Tulis di komentar, dan subscribe GarisCerita!"],
 'semarang': ["Tahukah kamu? Nama kota Semarang diduga berasal dari pohon asam!",
  "Dalam bahasa Jawa, asem berarti asam, dan arang berarti jarang.",
  "Konon, di daerah yang subur ini tumbuh pohon-pohon asam yang letaknya berjauhan.",
  "Dari sebutan asem arang itulah, lahir nama Semarang.",
  "Tokoh yang sering dikaitkan dengan awal kota ini adalah Ki Ageng Pandan Arang, yang membuka permukiman dan berdakwah di sana.",
  "Tanggal dua Mei seribu lima ratus empat puluh tujuh ditetapkan sebagai hari jadi Semarang.",
  "Kini, Semarang dikenal sebagai kota pelabuhan, dan juga kota lunpia.",
  "Kamu sudah coba lunpia Semarang? Tulis di komentar, dan subscribe GarisCerita!"],
 'banyuwangi': ["Tahukah kamu? Nama Banyuwangi berasal dari air yang harum!",
  "Banyu berarti air, dan wangi berarti harum.",
  "Menurut legenda, ada seorang patih bernama Sidapaksa, dan istrinya yang setia, Sri Tanjung.",
  "Seorang raja ingin memisahkan mereka, lalu menyuruh Sidapaksa pergi jauh dengan tugas berat.",
  "Menurut versi yang populer, saat kembali, Sidapaksa termakan fitnah dan mengira istrinya tidak setia.",
  "Sri Tanjung pun bersumpah. Jika air sungai ini menjadi wangi, berarti ia tidak bersalah.",
  "Air itu pun berubah jernih dan harum. Dari sanalah nama Banyuwangi dikenal.",
  "Kisah ini legenda dengan banyak versi. Tulis versi yang kamu tahu di komentar, dan subscribe GarisCerita!"],
}
tts = open(f'{ROOT}/scripts/kopi/tts_batik.sh').read()
for c, L in S.items():
    d = f'{ROOT}/kota-{c}'
    os.makedirs(f'{d}/audio', exist_ok=True)
    shutil.copytree(f'{ROOT}/batik/web', f'{d}/web', dirs_exist_ok=True)
    for f in ('words.js', 'warp.js', 'scenes.js', 'env_batik.js'):
        if os.path.exists(f'{d}/web/{f}'): os.remove(f'{d}/web/{f}')
    idx = open(f'{d}/web/index.html').read().replace('<script src="env_batik.js"></script>', '')
    open(f'{d}/web/index.html', 'w').write(idx)
    shutil.copy(f'{ROOT}/batik/captions.json', f'{d}/captions.json')
    json.dump(L, open(f'{d}/script.json', 'w'), ensure_ascii=False, indent=1)
    open(f'{ROOT}/scripts/kota/tts_{c}.sh', 'w').write(tts.replace('/batik', f'/kota-{c}'))
    print(c, len(L), sum(len(x.split()) for x in L))
