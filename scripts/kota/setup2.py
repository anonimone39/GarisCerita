import json, os, shutil
ROOT = '/home/user/GarisCerita'
S = {
 'medan': ["Tahukah kamu? Kota sebesar Medan berawal dari sebuah kampung kecil di tepi sungai!",
  "Kampung itu berada di pertemuan dua sungai, yaitu Sungai Deli dan Sungai Babura.",
  "Menurut naskah Riwayat Hamparan Perak, kampung itu dibuka oleh Guru Patimpus, seorang tokoh masyarakat Karo.",
  "Lalu, dari mana nama Medan? Ada beberapa versi.",
  "Versi pertama, medan berarti tanah lapang.",
  "Versi lain, dalam bahasa Karo, medan diartikan sebagai menjadi sehat, atau menjadi lebih baik.",
  "Tanggal satu Juli seribu lima ratus sembilan puluh ditetapkan sebagai hari jadi Kota Medan.",
  "Tanggal itu sebenarnya perkiraan, dan sampai sekarang masih diperdebatkan para ahli.",
  "Dari kampung kecil di tepi sungai, Medan kini menjadi salah satu kota terbesar di Indonesia.",
  "Kamu pernah ke Medan? Tulis di komentar, dan subscribe GarisCerita!"],
 'makassar': ["Tahukah kamu? Nama Makassar diduga berasal dari kata yang berarti menampakkan diri!",
  "Makassar adalah kota pelabuhan penting di Sulawesi Selatan, yang dulu dikuasai Kerajaan Gowa dan Tallo.",
  "Menurut cerita yang diwariskan turun-temurun, Raja Tallo bertemu dengan sosok yang bercahaya.",
  "Peristiwa itu kemudian disebut akkasaraki, yang artinya menampakkan diri.",
  "Dari kata itulah, nama Makassar diduga berasal.",
  "Namun, cerita ini adalah tradisi lisan, dan asal kata sebenarnya belum dipastikan para ahli.",
  "Pada sembilan November seribu enam ratus tujuh, salat Jumat pertama digelar di masjid kerajaan.",
  "Tanggal itu kini diperingati sebagai hari jadi Kota Makassar.",
  "Hingga sekarang, Makassar dikenal sebagai kota pelaut dan pedagang yang tangguh.",
  "Kamu pernah coba coto Makassar? Tulis di komentar, dan subscribe GarisCerita!"],
 'yogyakarta': ["Tahukah kamu? Kota Yogyakarta lahir dari sebuah kerajaan yang dibelah dua!",
  "Pada tiga belas Februari seribu tujuh ratus lima puluh lima, ditandatangani Perjanjian Giyanti.",
  "Perjanjian ini membagi Mataram menjadi Kasunanan Surakarta, dan Kasultanan Yogyakarta.",
  "Pangeran Mangkubumi pun menjadi sultan pertama, dengan gelar Sultan Hamengku Buwono yang pertama.",
  "Ia menamai wilayahnya Ngayogyakarta Hadiningrat.",
  "Nama ini sering dikaitkan dengan Ayodya, kerajaan dalam kisah Ramayana.",
  "Banyak juga yang mengartikannya sebagai kota yang layak dan makmur.",
  "Pada tujuh Oktober seribu tujuh ratus lima puluh enam, sultan pindah ke keraton yang baru.",
  "Tanggal itu kini diperingati sebagai hari jadi Kota Yogyakarta.",
  "Kamu paling suka apa dari Jogja? Tulis di komentar, dan subscribe GarisCerita!"],
 'bogor': ["Tahukah kamu? Kota Bogor dulu bernama Buitenzorg!",
  "Jauh sebelum itu, di kawasan ini berdiri Pakuan, ibu kota Kerajaan Pajajaran.",
  "Pada tiga Juni seribu empat ratus delapan puluh dua, Sri Baduga Maharaja dinobatkan sebagai raja.",
  "Tanggal penobatan itu kini diperingati sebagai hari jadi Bogor.",
  "Di masa Belanda, kota ini disebut Buitenzorg.",
  "Lalu, dari mana nama Bogor? Ada beberapa versi.",
  "Ada yang mengaitkannya dengan Buitenzorg, karena lidah orang setempat menyebutnya Bogor.",
  "Ada juga yang mengatakan bogor berarti tunggul pohon kawung, atau pohon aren.",
  "Versi mana yang benar, sampai sekarang belum ada kepastian.",
  "Kini Bogor dikenal sebagai kota hujan. Kamu pernah ke sana? Tulis di komentar, dan subscribe GarisCerita!"],
 'palembang': ["Tahukah kamu? Nama Palembang berkaitan erat dengan air!",
  "Salah satu penjelasan menyebut, pa artinya tempat, dan lembang artinya tanah rendah yang tergenang air.",
  "Ini cocok dengan alamnya, karena Palembang dialiri Sungai Musi dan banyak daerah rawa.",
  "Ada juga versi lain, yaitu dari kata melimbang, artinya mendulang emas.",
  "Konon, dulu orang mendulang emas di sekitar Bukit Siguntang.",
  "Palembang juga dikenal sebagai salah satu pusat Kerajaan Sriwijaya.",
  "Prasasti Kedukan Bukit mencatat berdirinya sebuah permukiman pada tahun enam ratus delapan puluh tiga.",
  "Karena itu, tanggal tujuh belas Juni diperingati sebagai hari jadi Kota Palembang.",
  "Itulah sebabnya Palembang sering disebut sebagai salah satu kota tertua di Indonesia.",
  "Kamu suka pempek? Tulis di komentar, dan subscribe GarisCerita!"],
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
