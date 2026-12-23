import json
ROOT='/home/user/GarisCerita'
M = {
 'medan': ("Kota Medan Berawal dari Kampung Kecil! 😱 | Asal Nama Medan", "Kota sebesar Medan berawal dari kampung kecil di pertemuan Sungai Deli dan Babura! 🏙️\nMenurut naskah Riwayat Hamparan Perak, kampung itu dibuka Guru Patimpus. Nama Medan punya beberapa versi: tanah lapang, atau menjadi sehat dalam bahasa Karo.", "#AsalNamaMedan #Medan #GuruPatimpus",
   "Hari jadi 1 Juli 1590 adalah perkiraan (panitia 1971) dan diperdebatkan. Ada juga versi kata madan yang tidak dipakai di video. Sumber: detik.com (Guru Patimpus; asal kata Medan), Good News From Indonesia (kontroversi hari jadi)."),
 'makassar': ("Nama Makassar Berarti Menampakkan Diri?! ✨ | Asal Nama Makassar", "Nama Makassar diduga berasal dari kata akkasaraki, yang berarti menampakkan diri. ✨\nIni cerita turun-temurun tentang Raja Tallo. Pada 9 November 1607 digelar salat Jumat pertama, yang kini diperingati sebagai hari jadi kota.", "#AsalNamaMakassar #Makassar #GowaTallo",
   "Etimologi akkasaraki hanya dari sumber sekunder dan tradisi lisan; belum ada kajian yang memastikan. Dalam tradisi, sosok itu disebut sebagai penampakan Nabi Muhammad; video sengaja hanya menyebut sosok bercahaya dan tidak menggambar sosok apa pun. Sumber: detik.com (hari jadi, Datuk Ri Bandang), Good News From Indonesia."),
 'yogyakarta': ("Yogyakarta Lahir dari Kerajaan yang Dibelah Dua! 👑 | Asal Nama Jogja", "Yogyakarta lahir dari Perjanjian Giyanti 1755 yang membagi Mataram jadi dua! 👑\nSultan Hamengku Buwono I menamai wilayahnya Ngayogyakarta Hadiningrat, dan 7 Oktober 1756 kini jadi hari jadi Kota Yogyakarta.", "#AsalNamaJogja #Yogyakarta #Jogja",
   "Tanggal Giyanti, nama Ngayogyakarta, dan hari jadi (Perda 6/2004) didukung sumber. Kaitan Ayodya dengan Ramayana dan arti layak serta makmur adalah penjelasan populer dari pengetahuan umum, tidak terkonfirmasi lewat pencarian. Sumber: RRI, detik.com, Wikipedia Treaty of Giyanti."),
 'bogor': ("Bogor Dulu Bernama Buitenzorg! 🌧️ | Asal Nama Bogor", "Kota hujan ini dulu disebut Buitenzorg! 🌧️\nJauh sebelumnya di sini berdiri Pakuan, ibu kota Pajajaran. 3 Juni 1482, penobatan Sri Baduga Maharaja, kini jadi hari jadi Bogor. Asal nama Bogor punya beberapa versi.", "#AsalNamaBogor #Bogor #Pajajaran",
   "Tidak ada versi nama Bogor yang pasti. Versi tunggul kawung adalah cerita populer dari pengetahuan umum yang tidak muncul di hasil pencarian. Sumber: ANTARA, Good News From Indonesia, Wikipedia History of Bogor."),
 'palembang': ("Nama Palembang Ternyata dari Air! 💧 | Asal Nama Palembang", "Nama Palembang berkaitan erat dengan air! 💧\nAda yang menyebut pa (tempat) dan lembang (tanah tergenang), ada juga versi melimbang emas. Prasasti Kedukan Bukit menjadi dasar hari jadi 17 Juni 683.", "#AsalNamaPalembang #Palembang #Sriwijaya",
   "Etimologi masih diperdebatkan. Sebagian sumber menulis 16 Juni atau tahun 682. Sumber: detik.com (asal-usul nama Palembang, prasasti Sriwijaya), Wikipedia Palembang."),
}
for c,(judul, body, tags, fakta) in M.items():
    L=json.load(open(f'{ROOT}/kota-{c}/script.json'))
    md=f"""# SEJARAH NAMA {c.upper()} (stickman)

9:16, 10 adegan.

Hook 5 detik: "{L[0]}"

## Naskah
""" + "\n".join(f"{i+1}. {x}" for i,x in enumerate(L)) + f"""

## Catatan fakta
{fakta}

## Caption YouTube Shorts
Judul: {judul}

{body}
Tulis di komentar 👇
Subscribe GarisCerita dan nyalakan lonceng 🔔 untuk sejarah kota berikutnya!

#Shorts {tags} #SejarahKota #SejarahIndonesia #FaktaSejarah #GarisCerita

🙏 Mohon maaf jika ada perbedaan cerita atau karakter dengan versi yang kamu ketahui. Video ini dibuat sebagai hiburan dan pengantar sejarah. Silakan koreksi atau tambahkan lewat DM atau komentar, dengan senang hati kami terima!
"""
    open(f'{ROOT}/docs/naskah/kota_{c}.md','w').write(md)
p=f'{ROOT}/docs/PANDUAN-PRODUKSI-CLOUD.md'; s=open(p).read()
s=s.replace("| sekitar 45-55 s, asal nama kota |", "| sekitar 45-55 s, asal nama kota |\n| kota-medan, kota-makassar, kota-yogyakarta, kota-bogor, kota-palembang | scripts/kota (setup2.py, KOTA=\"...\" redo.sh) | sekitar 60-75 s, asal nama kota |")
open(p,'w').write(s)
